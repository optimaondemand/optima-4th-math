/* OAO Math Tools: live sessions (like Nearpod's live mode)
   The teacher opens live.html, starts a session and gets a 5-letter code.
   Students join at live.html?join, type the code and their first name, and land in the tool the teacher sent.
   Every change a student makes is sent (a few times a second at most) to the teacher, who sees a grid of every screen.

   Where the data lives
   - With window.OAOM_LIVE_CONFIG.firebase set (live-config.js): Firebase Realtime Database + anonymous sign-in.
   - Without it: practice mode. Tabs on this one computer talk to each other (BroadcastChannel + localStorage).

   Data (same shape in both):
   live/<code>/owner          teacher's uid
   live/<code>/ctl            {open, created, push:{n, t, s, lesson}, pause, names}   written by the teacher
   live/<code>/work/<uid>     {name, t, s, lesson, at, on, help}                       written by one student, read by the teacher
   Nothing else is kept. Ending the session deletes live/<code>. */
var OAOLive = (function () {
  'use strict';
  var CFG = window.OAOM_LIVE_CONFIG || {};
  var params = new URLSearchParams(location.search);
  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var ABC = 'ACDEFGHJKMNPQRTUVWXY34679'; /* no 0/O, 1/I/L, 2/Z, 5/S, 8/B: easy to read off the board */

  function code() { var c = ''; for (var i = 0; i < 5; i++) c += ABC[Math.floor(Math.random() * ABC.length)]; return c; }
  function cleanCode(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); }
  function loadScript(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error('Could not load ' + src)); }; document.head.appendChild(s); }); }

  /* ---------- practice backend: one computer, many tabs ---------- */
  function practice() {
    /* each student's work is its own localStorage key, so tabs writing at the same moment never undo each other */
    var PRE = 'oaolive|', bc = 'BroadcastChannel' in window ? new BroadcastChannel('oaolive') : null, subs = [];
    var uid = sessionStorage.getItem('oaolive.uid'); if (!uid) { uid = 'p' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('oaolive.uid', uid); }
    function depth(ks) { return ks[2] === 'work' ? 4 : ks[2] === 'chat' ? 5 : 3; } /* one key per student's work and per chat message */
    function keys() { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PRE) === 0) o.push(k); } return o; }
    function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function at(path) {
      var ks = path.split('/'), d = depth(ks);
      if (ks.length >= d) { var v = read(PRE + ks.slice(0, d).join('/')); ks.slice(d).forEach(function (k) { v = v == null || v[k] === undefined ? null : v[k]; }); return v == null ? null : v; }
      var pre = PRE + path + '/', out = null;
      keys().forEach(function (k) { if (k.indexOf(pre) !== 0) return; var rest = k.slice(pre.length).split('/'), o = out = out || {}; rest.slice(0, -1).forEach(function (r) { o = o[r] = o[r] || {}; }); o[rest[rest.length - 1]] = read(k); });
      return out;
    }
    function put(path, val, merge) {
      var ks = path.split('/'), d = depth(ks);
      if (ks.length < d) { if (val === null) { var pre = PRE + path + '/'; keys().forEach(function (k) { if (k.indexOf(pre) === 0) localStorage.removeItem(k); }); } ping(); return; }
      var key = PRE + ks.slice(0, d).join('/'), sub = ks.slice(d), doc = read(key);
      if (!sub.length) { if (val === null) doc = null; else if (merge && doc && typeof doc === 'object') Object.keys(val).forEach(function (k) { if (val[k] === null) delete doc[k]; else doc[k] = val[k]; }); else doc = val; }
      else { doc = doc && typeof doc === 'object' ? doc : {}; var p = doc, last = sub.pop(); sub.forEach(function (k) { if (typeof p[k] !== 'object' || !p[k]) p[k] = {}; p = p[k]; });
        if (val === null) delete p[last]; else if (merge && p[last] && typeof p[last] === 'object') Object.keys(val).forEach(function (k) { if (val[k] === null) delete p[last][k]; else p[last][k] = val[k]; }); else p[last] = val; }
      try { if (doc === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(doc)); } catch (e) {}
      ping();
    }
    function ping() { if (bc) bc.postMessage(1); fire(); }
    function fire() { subs.forEach(function (s) { var v = at(s.path), j = JSON.stringify(v); if (j !== s.last) { s.last = j; s.cb(v); } }); }
    if (bc) bc.onmessage = fire;
    window.addEventListener('storage', function (e) { if (!e.key || e.key.indexOf(PRE) === 0) fire(); });
    var gone = [];
    window.addEventListener('pagehide', function () { gone.forEach(function (g) { put(g[0], g[1], true); }); });
    return {
      practice: true, uid: function () { return uid; },
      newId: function () { uid = 'p' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('oaolive.uid', uid); },
      ready: function () { return Promise.resolve(uid); },
      get: function (path) { return Promise.resolve(at(path)); },
      set: function (path, val) { put(path, val, false); return Promise.resolve(); },
      update: function (path, val) { put(path, val, true); return Promise.resolve(); },
      remove: function (path) { put(path, null); return Promise.resolve(); },
      on: function (path, cb) { var s = { path: path, cb: cb, last: undefined }; subs.push(s); setTimeout(fire, 0); return function () { subs.splice(subs.indexOf(s), 1); }; },
      onLeave: function (path, val) { gone.push([path, val]); }
    };
  }

  /* ---------- Firebase backend ---------- */
  function firebaseBackend() {
    var dbRef = null, uid = null, readyP = null;
    function ready() {
      if (readyP) return readyP;
      readyP = loadScript(SDK + 'firebase-app-compat.js')
        .then(function () { return Promise.all([loadScript(SDK + 'firebase-auth-compat.js'), loadScript(SDK + 'firebase-database-compat.js')]); })
        .then(function () {
          var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(CFG.firebase);
          dbRef = app.database();
          return app.auth().signInAnonymously();
        })
        .then(function (cred) { uid = cred.user.uid; return uid; });
      return readyP;
    }
    function ref(p) { return dbRef.ref(p); }
    return {
      practice: false, uid: function () { return uid; }, ready: ready,
      get: function (p) { return ref(p).get().then(function (s) { return s.val(); }); },
      set: function (p, v) { return ref(p).set(v); },
      update: function (p, v) { return ref(p).update(v); },
      remove: function (p) { return ref(p).remove(); },
      on: function (p, cb) { var r = ref(p), f = function (s) { cb(s.val()); }; r.on('value', f, function () { cb(null); }); return function () { r.off('value', f); }; },
      onLeave: function (p, v) { ref(p).onDisconnect().update(v); }
    };
  }

  var B = null;
  function backend() { if (!B) B = CFG.firebase && CFG.firebase.databaseURL ? firebaseBackend() : practice(); return B; }

  /* the URL a student should be on for a push from the teacher */
  function pushURL(c, push) {
    var base = location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/, '');
    var tail = '&st=1&live=' + c + '&ln=' + push.n;
    if (push.kind === 'facts') return base + 'fluency.html?q=' + encodeURIComponent(push.q || '') + tail;
    if (push.kind === 'puzzle') return base + 'puzzle.html?p=' + encodeURIComponent(push.p) + tail;
    var q = push.lesson ? 'lesson=' + encodeURIComponent(push.lesson) : 't=' + encodeURIComponent(push.t) + (push.game ? '&game=' + encodeURIComponent(push.game) : '');
    return base + 'tool.html?' + q + tail + (!push.lesson && push.s ? '#s=' + push.s : '');
  }

  /* ---------- marks: notes, stickers and pen lines drawn over the tool ----------
     Two layers sit on the tool's stage, each an <svg> so "Turn in" pictures and the teacher's tiles include them:
     #lv-snotes  the student's own typed notes (kept in the tool state as S._lvn, so the student can edit them)
     #lv-tlayer  the teacher's pen lines, notes and stickers (kept apart in live/<code>/mark/<uid>; the student can't touch them)
     Positions are fractions of the stage width, like the pen. */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, a, p) { var e = document.createElementNS(SVGNS, tag); for (var k in a) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } if (p) p.appendChild(e); return e; }
  function stage() { return document.getElementById('om-stage'); }
  function layer(id) {
    var st = stage(); if (!st) return null;
    var v = document.getElementById(id);
    if (!v || v.parentNode !== st) { if (v) v.remove(); v = sv('svg', { id: id, class: 'lv-layer' }); st.appendChild(v); }
    var w = st.clientWidth, h = Math.max(st.scrollHeight, 200);
    v.setAttribute('width', w); v.setAttribute('height', h); v.setAttribute('viewBox', '0 0 ' + w + ' ' + h); v._w = w;
    return v;
  }
  function wrap(text) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (wd) { while (wd.length > 26) { if (line) { lines.push(line); line = ''; } lines.push(wd.slice(0, 26)); wd = wd.slice(26); } if ((line + ' ' + wd).trim().length > 26) { lines.push(line); line = wd; } else line = (line + ' ' + wd).trim(); });
    if (line) lines.push(line); return lines.slice(0, 8);
  }
  function pts(a, w) { var o = []; for (var i = 1; i < a.length; i += 2) o.push((a[i] * w).toFixed(1) + ',' + (a[i + 1] * w).toFixed(1)); return o.join(' '); }
  /* data = {ink: [[color, x, y, ...]], notes: [{x, y, t}], st: [{x, y, e}]}; teacher = true draws the yellow "Teacher" notes */
  function paint(v, data, teacher) {
    if (!v) return; while (v.firstChild) v.removeChild(v.firstChild);
    var w = v._w, n = 0; data = data || {};
    (data.ink || []).forEach(function (a) { if (a && a.length > 3) { n++; sv('polyline', { points: pts(a, w), fill: 'none', stroke: a[0], 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v); } });
    (data.notes || []).forEach(function (o, i) {
      if (!o || !o.t) return; n++;
      var ls = wrap(o.t), x = o.x * w, y = o.y * w, bw = Math.max.apply(null, ls.map(function (l) { return l.length; })) * 8.4 + 20, bh = ls.length * 19 + (teacher ? 30 : 14);
      var g = sv('g', { 'data-i': i, class: 'lv-note' }, v);
      sv('rect', { x: x, y: y, width: Math.max(bw, teacher ? 74 : 40), height: bh, rx: 8, fill: teacher ? '#FFF6D6' : '#FFFFFF', stroke: teacher ? '#D99A00' : '#1C2E63', 'stroke-width': 2 }, g);
      if (teacher) sv('text', { x: x + 10, y: y + 16, 'font-size': 11, 'font-weight': 800, fill: '#8A5A00', text: 'TEACHER' }, g);
      ls.forEach(function (l, k) { sv('text', { x: x + 10, y: y + (teacher ? 33 : 21) + k * 19, 'font-size': 15, 'font-weight': 700, fill: '#0E1C42', text: l }, g); });
    });
    (data.st || []).forEach(function (o) { if (!o || !o.e) return; n++; sv('text', { x: o.x * w, y: o.y * w, 'font-size': 34, 'text-anchor': 'middle', 'dominant-baseline': 'central', text: o.e }, v); });
    v.style.display = n ? '' : 'none'; /* an empty layer must not widen pictures */
  }
  /* the hand tools on a layer: mode 'pen', 'type', 'st:<emoji>' or 'off'. get()/put() read and save the layer's data */
  function tools(v, get, put, color) {
    var mode = 'off', pen = null, editing = null;
    function xy(e) { var r = v.getBoundingClientRect(); return { x: +((e.clientX - r.left) / r.width).toFixed(4), y: +((e.clientY - r.top) / r.width).toFixed(4) }; }
    function bind(nv) {
      v = nv; if (!v || v._lvBound) { setMode(mode); return; } v._lvBound = 1;
      v.addEventListener('pointerdown', function (e) {
        if (mode === 'off') return; e.preventDefault(); var p = xy(e), d = get();
        if (mode === 'pen') { try { v.setPointerCapture(e.pointerId); } catch (x) {} pen = [color, p.x, p.y]; var line = sv('polyline', { fill: 'none', stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v); v.style.display = '';
          v.onpointermove = function (ev) { if (!pen) return; var q = xy(ev); pen.push(q.x, q.y); line.setAttribute('points', pts(pen, v._w)); };
          v.onpointerup = v.onpointercancel = function () { if (pen && pen.length > 5) { d.ink = (d.ink || []).concat([pen]); if (d.ink.length > 60) d.ink.shift(); put(d); } pen = null; v.onpointermove = null; };
          return; }
        if (mode.indexOf('st:') === 0) { d.st = (d.st || []).concat([{ x: p.x, y: p.y, e: mode.slice(3) }]).slice(-30); put(d); return; }
        if (mode === 'type') { var g = e.target.closest && e.target.closest('.lv-note'); edit(g ? +g.getAttribute('data-i') : -1, p); }
      });
    }
    function edit(i, p) {
      if (editing) editing.blur();
      var d = get(), notes = d.notes || [], o = i > -1 ? notes[i] : { x: p.x, y: p.y, t: '' }, st = stage(), w = v._w;
      var ta = document.createElement('textarea'); ta.className = 'lv-edit'; ta.value = o.t || ''; ta.maxLength = 200; ta.rows = 3;
      ta.setAttribute('aria-label', 'Type your note. Press Enter to save. Leave it empty to remove it.');
      ta.style.left = Math.min(o.x * w, Math.max(0, w - 240)) + 'px'; ta.style.top = (o.y * w) + 'px';
      st.appendChild(ta); editing = ta; try { window.focus(); } catch (x) {} ta.focus(); setTimeout(function () { if (editing === ta) ta.focus(); }, 0); /* inside the teacher's frame the frame needs focus first */
      var done = false;
      function save() { if (done) return; done = true; editing = null; var txt = ta.value.trim(); ta.remove(); var d2 = get(), ns = (d2.notes || []).slice();
        if (i > -1) { if (txt) ns[i] = { x: o.x, y: o.y, t: txt }; else ns.splice(i, 1); } else if (txt) ns.push({ x: o.x, y: o.y, t: txt });
        d2.notes = ns.slice(-20); put(d2); }
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); save(); } if (e.key === 'Escape') { ta.value = o.t || ''; save(); } });
      ta.addEventListener('blur', save);
    }
    function setMode(m) { mode = m; if (!v) return; v.classList.toggle('lv-active', m !== 'off'); v.style.cursor = m === 'pen' ? 'crosshair' : m === 'type' ? 'text' : m === 'off' ? '' : 'copy'; if (m !== 'off') v.style.display = ''; }
    return { bind: bind, set: setMode, get current() { return mode; } };
  }

  /* ---------- private chat between the teacher and one student ----------
     live/<code>/chat/<uid>/<id> = {by: 's' | 't', t: text, a: voice note (teacher only, a data: URL), at}
     chatBox(el, o): o.me = 's' or 't', o.send(msg), o.voice = true for the teacher's 🎙 button, o.them = the other person's name */
  function msgId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function chatBox(el, o) {
    var E = OAOM.esc, rec = null, chunks = [], timer = null, started = 0, pending = null;
    el.classList.add('lv-chat');
    el.innerHTML = '<div class="lv-msgs" role="log" aria-live="polite" aria-label="Messages"></div>' +
      '<div class="lv-voice" hidden></div>' +
      '<form class="lv-compose"><textarea rows="2" maxlength="500" aria-label="Type a message" placeholder="' + (o.me === 's' ? 'Type a message to your teacher' : 'Type a private message') + '"></textarea>' +
      '<div class="lv-crow">' + (o.voice ? '<button type="button" class="om-btn small lv-rec">🎙 <span class="lbl">Voice note</span></button>' : '') + '<span style="flex:1"></span><button type="submit" class="om-btn small primary">Send</button></div></form>';
    var list = el.querySelector('.lv-msgs'), ta = el.querySelector('textarea'), form = el.querySelector('form'), vb = el.querySelector('.lv-voice'), recB = el.querySelector('.lv-rec');
    form.onsubmit = function (e) { e.preventDefault(); var x = ta.value.trim(); if (!x) return; o.send({ by: o.me, t: x.slice(0, 500), at: Date.now() }); ta.value = ''; ta.focus(); };
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.onsubmit(e); } });
    function secs() { return Math.floor((Date.now() - started) / 1000); }
    function stopRec() { if (rec && rec.state !== 'inactive') rec.stop(); clearInterval(timer); }
    if (recB) recB.onclick = function () {
      if (rec && rec.state === 'recording') { stopRec(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { OAOM.toast('Voice notes don’t work in this browser. Try Chrome.'); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].filter(function (m) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m); })[0];
        rec = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 }); chunks = [];
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          recB.classList.remove('on'); recB.querySelector('.lbl').textContent = 'Voice note';
          var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }), fr = new FileReader();
          fr.onload = function () { pending = fr.result; vb.hidden = false;
            vb.innerHTML = '<span class="lv-vlbl">Your voice note</span><audio controls src="' + pending + '"></audio><div class="lv-crow"><button type="button" class="om-btn small" data-vx>Delete</button><span style="flex:1"></span><button type="button" class="om-btn small primary" data-vs>Send voice note</button></div>';
            vb.querySelector('[data-vx]').onclick = function () { pending = null; vb.hidden = true; vb.innerHTML = ''; };
            vb.querySelector('[data-vs]').onclick = function () { if (pending) o.send({ by: o.me, a: pending, at: Date.now() }); pending = null; vb.hidden = true; vb.innerHTML = ''; };
          };
          fr.readAsDataURL(blob);
        };
        rec.start(); started = Date.now(); recB.classList.add('on'); recB.querySelector('.lbl').textContent = 'Stop (0:00)';
        timer = setInterval(function () { var s = secs(); recB.querySelector('.lbl').textContent = 'Stop (0:' + (s < 10 ? '0' : '') + s + ')'; if (s >= 30) stopRec(); }, 250);
      }).catch(function () { OAOM.toast('Allow the microphone to record a voice note.'); });
    };
    return {
      render: function (msgs) {
        var arr = Object.keys(msgs || {}).map(function (k) { return msgs[k]; }).filter(function (m) { return m && (m.t || m.a); }).sort(function (a, b) { return a.at - b.at; });
        var atEnd = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
        list.innerHTML = arr.length ? arr.map(function (m) {
          var mine = m.by === o.me, who = mine ? 'You' : (m.by === 't' ? 'Teacher' : E(o.them || 'Student'));
          return '<div class="lv-msg ' + (mine ? 'mine' : 'theirs') + (m.by === 't' ? ' t' : '') + '"><span class="lv-who">' + who + '</span>' +
            (m.a ? '<span class="lv-vlbl">🔊 Voice note</span><audio controls preload="metadata" src="' + E(m.a) + '"></audio>' : '<span class="lv-txt">' + E(m.t) + '</span>') + '</div>';
        }).join('') : '<p class="lv-none">' + (o.me === 's' ? 'Only your teacher can see this chat.' : 'Only you and this student can see this chat.') + '</p>';
        if (atEnd || arr.length && arr[arr.length - 1].by === o.me) list.scrollTop = list.scrollHeight;
        return arr;
      },
      focus: function () { list.scrollTop = list.scrollHeight; ta.focus(); },
      toEnd: function () { list.scrollTop = list.scrollHeight; }
    };
  }

  /* a game sent in a live session: its rules sit above the tool (games.js loads only when needed) */
  function gameCard(id) {
    var s = document.createElement('script'); s.src = 'games.js';
    s.onload = function () {
      var g = window.OAOM_GAMES && OAOM_GAMES.get(id), card = document.querySelector('.om-stagecard'); if (!g || !card) return;
      var fx = OAOM_GAMES.fracHTML || function (x) { return OAOM.esc(x); };
      var d = OAOM.el('details', { class: 'lv-game', open: '' }, '<summary>🎲 Game: ' + OAOM.esc(g.title) + '</summary>' + (g.goal ? '<p class="lv-ggoal">' + fx(g.goal) + '</p>' : '') + '<ol>' + g.rules.map(function (r) { return '<li>' + fx(r) + '</li>'; }).join('') + '</ol>' + (g.win ? '<p><b>To win:</b> ' + fx(g.win) + '</p>' : ''));
      card.insertBefore(d, card.firstChild.nextSibling);
    };
    document.head.appendChild(s);
  }

  /* ---------- student side: runs inside tool.html when the URL has &live=CODE ---------- */
  function student() {
    var c = cleanCode(params.get('live')); if (!c || !window.OAOM) return;
    var me = {}; try { me = JSON.parse(sessionStorage.getItem('oaolive.me') || '{}'); } catch (e) {}
    if (me.code !== c || !me.name) { location.replace('live.html?join=' + c); return; }
    var be = backend(), ln = +params.get('ln') || 0, path, sendT = 0, lastSent = '', help = 0, hk = 'help', mark = null, lastFix = null, uidMe = null;
    /* an activity page instead of a tool: Fact Check or a puzzle */
    var act = /fluency\.html$/.test(location.pathname) ? 'facts' : /puzzle\.html$/.test(location.pathname) ? 'puzzle' : null;
    document.body.classList.add('live-on');
    var bar = OAOM.el('div', { class: 'lv-bar om-noprint', role: 'status' }, '<span class="lv-dot" aria-hidden="true"></span><span><b>Live with your teacher</b> · ' + OAOM.esc(me.name) + '</span><span class="lv-sp"></span>' +
      '<button type="button" class="om-btn small" id="lv-help" aria-pressed="false">✋ <span class="lbl">I need help</span></button><button type="button" class="om-btn small" id="lv-check" aria-pressed="false">✅ <span class="lbl">Check my work</span></button><button type="button" class="om-btn small" id="lv-chatb" aria-expanded="false" aria-controls="lv-drawer">💬 <span class="lbl">Chat</span><span class="lv-badge" hidden></span></button>');
    var top = document.querySelector('.om-top'); top.parentNode.insertBefore(bar, top.nextSibling);
    var cover = OAOM.el('div', { class: 'lv-cover', hidden: '' }); document.body.appendChild(cover);
    var app = document.getElementById('app') || document.getElementById('fl-app') || document.querySelector('main') || document.createElement('div');
    /* private chat with the teacher: a drawer at the bottom right */
    var drawer = OAOM.el('section', { class: 'lv-drawer om-noprint', id: 'lv-drawer', hidden: '', 'aria-label': 'Chat with your teacher' }, '<div class="lv-dhead"><b>Chat with your teacher</b><button type="button" class="om-btn small" data-dx aria-label="Close the chat">✕</button></div><div class="lv-dbody"></div>');
    document.body.appendChild(drawer);
    var chatB = bar.querySelector('#lv-chatb'), badge = chatB.querySelector('.lv-badge'), seen = +sessionStorage.getItem('oaolive.seen.' + c) || 0, lastMsgs = null, chatPath = null;
    var cbox = chatBox(drawer.querySelector('.lv-dbody'), { me: 's', them: 'Teacher', send: function (m) { if (chatPath) be.set(chatPath + '/' + msgId(), m).catch(function () { OAOM.toast('That message didn’t send. Check your internet.'); }); } });
    function chatOpen(on) { drawer.hidden = !on; chatB.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) { markSeen(); cbox.focus(); } else chatB.focus(); }
    function markSeen() { seen = Date.now(); try { sessionStorage.setItem('oaolive.seen.' + c, seen); } catch (e) {} badge.hidden = true; }
    chatB.onclick = function () { chatOpen(drawer.hidden); };
    drawer.querySelector('[data-dx]').onclick = function () { chatOpen(false); };
    function shut(html) { cover.innerHTML = '<div class="lv-card" role="alertdialog" aria-modal="true">' + html + '</div>'; cover.hidden = false; app.inert = true; bar.inert = true; drawer.inert = true; }
    function open() { cover.hidden = true; app.inert = false; bar.inert = false; drawer.inert = false; }
    /* Type button next to the pen: tap it, then tap the tool to put a note there. Tap your own note to change it; empty removes it. */
    var tb = act ? null : document.querySelector('.om-toolbar'), penB = act ? null : document.getElementById('om-pen');
    var typeB = OAOM.el('button', { type: 'button', class: 'om-btn small', id: 'lv-type', 'aria-pressed': 'false', title: 'Type a note on your work' }, '🔤 <span class="lbl">Type</span>');
    if (tb && penB) penB.parentNode.insertBefore(typeB, penB.nextSibling);
    var mine = tools(null, function () { var cur = OAOM.current(); return { notes: (cur && cur.S._lvn) || [] }; },
      function (d) { var cur = OAOM.current(); if (!cur) return; if (d.notes && d.notes.length) cur.S._lvn = d.notes; else delete cur.S._lvn; OAOM.save(); });
    function typeOn(on) { mine.set(on ? 'type' : 'off'); typeB.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on && penB && penB.getAttribute('aria-pressed') === 'true') penB.click(); }
    typeB.onclick = function () { typeOn(mine.current !== 'type'); if (mine.current === 'type') OAOM.toast('Tap your work where the note should go.'); };
    if (penB) penB.addEventListener('click', function () { if (penB.getAttribute('aria-pressed') === 'true' && mine.current === 'type') typeOn(false); });
    function layers() {
      if (act) return;
      var cur = OAOM.current(); if (!cur) return;
      var sl = layer('lv-snotes'); paint(sl, { notes: cur.S._lvn || [] }, false); mine.bind(sl);
      var tl = layer('lv-tlayer'); paint(tl, mark && mark.n === ln && mark.t === cur.id ? mark : null, true);
    }
    window.addEventListener('resize', function () { clearTimeout(layers._t); layers._t = setTimeout(layers, 150); });
    function actSnap() {
      var w = { name: me.name, at: Date.now(), on: true, help: help, hk: hk };
      if (act === 'facts') { w.t = '@facts'; w.s = JSON.stringify(window.OAOM_PROGRESS || { L: 'Fact Check', n: 0, log: [], cur: '', done: false }); return w; }
      var pz = document.querySelector('.pz'); if (!pz) return null;
      var cl = pz.cloneNode(true), a = pz.querySelectorAll('input,select,textarea'), b = cl.querySelectorAll('input,select,textarea');
      for (var i = 0; i < a.length; i++) { b[i].setAttribute('value', a[i].value); if (a[i].tagName === 'TEXTAREA') b[i].textContent = a[i].value; }
      [].forEach.call(cl.querySelectorAll('.pz-namebar,script'), function (n) { n.remove(); });
      var html = cl.outerHTML; if (html.length > 50000) html = html.slice(0, 50000);
      var msg = pz.querySelector('.pz-msg');
      w.t = '@puzzle'; w.s = JSON.stringify({ id: params.get('p') || '', title: (pz.querySelector('h2') || {}).textContent || 'Puzzle', msg: msg ? msg.textContent : '', html: html });
      return w;
    }
    function snapshot() { if (act) return actSnap(); var cur = OAOM.current(); if (!cur) return null; return { name: me.name, t: cur.id, s: OAOM.enc(cur.S), lesson: cur.lessonId || null, at: Date.now(), on: true, help: help, hk: hk }; }
    function send(force) {
      var w = snapshot(); if (!w || !path) return;
      var j = w.t + '|' + w.s + '|' + w.help + w.hk; if (!force && j === lastSent) return; lastSent = j;
      be.set(path, w).catch(function () {});
    }
    function soon() { clearTimeout(sendT); sendT = setTimeout(send, 400); }
    var helpB = bar.querySelector('#lv-help'), checkB = bar.querySelector('#lv-check');
    function paintHelp() {
      helpB.setAttribute('aria-pressed', help && hk === 'help' ? 'true' : 'false'); helpB.querySelector('.lbl').textContent = help && hk === 'help' ? 'Your teacher knows' : 'I need help';
      checkB.setAttribute('aria-pressed', help && hk === 'check' ? 'true' : 'false'); checkB.querySelector('.lbl').textContent = help && hk === 'check' ? 'Waiting for a check' : 'Check my work';
    }
    function ask(kind) { if (help && hk === kind) help = 0; else { help = Date.now(); hk = kind; } paintHelp(); send(true); }
    helpB.onclick = function () { ask('help'); }; checkB.onclick = function () { ask('check'); };
    if (!act) { OAOM.watch(function () { layers(); soon(); }); layers(); if (params.get('game')) gameCard(params.get('game')); }
    else if (act === 'facts') window.addEventListener('oaom:progress', soon);
    else { ['input', 'click', 'change', 'keyup'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(soon, 50); }, true); }); }
    be.ready().then(function (uid) {
      uidMe = uid; path = 'live/' + c + '/work/' + uid;
      be.onLeave(path, { on: false });
      send(true);
      setInterval(function () { send(true); }, 20000); /* still here */
      document.addEventListener('visibilitychange', function () { if (!document.hidden) send(true); });
      be.on('live/' + c + '/ctl', function (ctl) {
        if (!ctl || !ctl.open) { shut('<h2>Your teacher ended the live session.</h2><p>Great work today! You can close this tab.</p>'); return; }
        if (ctl.push && ctl.push.n !== ln) { location.replace(pushURL(c, ctl.push)); return; }
        if (ctl.pause) shut('<div class="lv-eyes" aria-hidden="true">👀</div><h2>Eyes on your teacher</h2><p>Your work is saved. It will come back in a moment.</p>');
        else if (!cover.hidden) open();
        if (help && ctl.cleared && ctl.cleared[uid] >= help) { help = 0; paintHelp(); send(true); }
      });
      /* private chat */
      chatPath = 'live/' + c + '/chat/' + uid;
      be.on(chatPath, function (msgs) {
        var arr = cbox.render(msgs), news = arr.filter(function (m) { return m.by === 't' && m.at > seen; });
        var fresh = lastMsgs !== null && arr.length > lastMsgs && arr[arr.length - 1].by === 't';
        if (fresh && drawer.hidden) { drawer.hidden = false; chatB.setAttribute('aria-expanded', 'true'); } /* a new message from the teacher opens the chat (without taking the student's keyboard focus) */
        if (!drawer.hidden) { markSeen(); if (fresh) cbox.toEnd(); }
        else if (news.length) { badge.hidden = false; badge.textContent = news.length; }
        if (fresh) OAOM.toast(arr[arr.length - 1].a ? 'Your teacher sent you a voice note.' : 'Your teacher sent you a message.');
        lastMsgs = arr.length;
      });
      if (act) return; /* marks and moved pieces are for tools only */
      /* the teacher's marks: shown on top, never part of the student's own work */
      be.on('live/' + c + '/mark/' + uid, function (m) {
        var before = mark ? JSON.stringify([mark.notes || [], mark.st || []]) : '[[],[]]'; mark = m; layers();
        if (m && m.n === ln && JSON.stringify([m.notes || [], m.st || []]) !== before && ((m.notes || []).length || (m.st || []).length)) OAOM.toast('Your teacher left you a note.');
      });
      /* the teacher moved pieces on this student's tool */
      be.on('live/' + c + '/fix/' + uid, function (f) {
        if (lastFix === null) { lastFix = f ? f.n : 0; return; } /* skip one left over from before this page loaded */
        if (!f || f.n === lastFix) return; lastFix = f.n;
        var cur = OAOM.current(); if (!cur || f.t !== cur.id) return;
        var st = null; try { st = OAOM.dec(f.s); } catch (e) {} if (!st) return;
        OAOM.mount(f.t, st, true); OAOM.save(); OAOM.toast('Your teacher moved some pieces to help you.');
      });
    }).catch(function () { bar.innerHTML = '<span><b>Live session:</b> we couldn’t connect. Check your internet and reload the page.</span>'; });
  }

  /* ---------- teacher's big view: one student's tool, live, that the teacher can change ----------
     tool.html?...&lvteach=1 inside live.html. Moving pieces sends the new setup back to that student;
     pen, notes and stickers go on the teacher layer, which the student can't erase. */
  function teach() {
    document.body.classList.add('lv-teach');
    var curT = '', curS = '', applying = false, mark = {}, gotMark = false, lastTouch = 0, waiting = null;
    var t = tools(null, function () { return JSON.parse(JSON.stringify(mark || {})); }, function (d) { mark = d; draw(); parent.postMessage({ lv: 'mark', mark: d }, '*'); }, '#D2453B');
    function draw() {
      var cur = OAOM.current(); if (!cur) return;
      paint(layer('lv-snotes'), { notes: cur.S._lvn || [] }, false);
      var tl = layer('lv-tlayer'); paint(tl, mark, true); t.bind(tl);
    }
    function apply(d) {
      if (d.t === curT && (Date.now() - lastTouch < 1500 || document.querySelector('.lv-edit'))) { /* never redraw under the teacher's hand or note */ waiting = d; clearTimeout(apply._t); apply._t = setTimeout(function () { if (waiting) { var w = waiting; waiting = null; apply(w); } }, 1600); return; }
      if (!gotMark && d.mark !== undefined) { mark = d.mark || {}; gotMark = true; } /* after the first show, this frame's own marks are the truth (only this teacher writes them) */
      if (d.t !== curT || d.s !== curS) { applying = true; try { OAOM.mount(d.t, d.s ? OAOM.dec(d.s) : {}); } catch (e) {} applying = false; curT = d.t; curS = d.s; }
      draw();
    }
    OAOM.watch(function (cur) {
      draw(); if (applying || !cur) return;
      var s = OAOM.enc(cur.S); if (cur.id === curT && s === curS) return;
      curT = cur.id; curS = s; lastTouch = Date.now();
      parent.postMessage({ lv: 'fix', t: cur.id, s: s }, '*');
    });
    document.addEventListener('pointerdown', function () { lastTouch = Date.now(); }, true);
    document.addEventListener('keydown', function () { lastTouch = Date.now(); }, true);
    window.addEventListener('resize', function () { clearTimeout(draw._t); draw._t = setTimeout(draw, 150); });
    window.addEventListener('message', function (e) {
      var d = e.data || {}; if (e.source !== parent) return;
      if (d.lv === 'show') apply(d);
      if (d.lv === 'mode') t.set(d.m);
      if (d.lv === 'clear') { mark = {}; draw(); parent.postMessage({ lv: 'mark', mark: {} }, '*'); }
    });
    parent.postMessage({ lv: 'tready' }, '*');
  }

  /* ---------- renderer: a hidden tool.html the teacher page uses to draw each student's screen ---------- */
  function renderer() {
    var busy = Promise.resolve();
    window.addEventListener('message', function (e) {
      var d = e.data || {}; if (d.lv !== 'render' || e.source !== parent) return;
      busy = busy.then(function () { return new Promise(function (ok) {
        var st = null; try { st = d.s ? OAOM.dec(d.s) : null; } catch (x) {}
        try { OAOM.mount(d.t, st || {}); } catch (x) { parent.postMessage({ lv: 'pic', key: d.key, err: 1 }, '*'); ok(); return; }
        var cur = OAOM.current();
        paint(layer('lv-snotes'), { notes: (cur && cur.S._lvn) || [] }, false);
        paint(layer('lv-tlayer'), d.mark || null, true);
        var go = function () { OAOM.workPicture(function (cv) {
          var w = d.w || 520, k = Math.min(1, w / cv.width), o = document.createElement('canvas'); o.width = Math.round(cv.width * k); o.height = Math.round(cv.height * k);
          o.getContext('2d').drawImage(cv, 0, 0, o.width, o.height);
          var ro = document.getElementById('om-readout'), hid = document.body.classList.contains('hide-nums');
          parent.postMessage({ lv: 'pic', key: d.key, url: o.toDataURL('image/jpeg', 0.82), ratio: o.height / o.width, readout: !hid && ro ? ro.innerHTML : '' }, '*'); ok();
        }, { title: false, date: false, totals: false, clean: true }); };
        requestAnimationFrame(function () { requestAnimationFrame(function () { setTimeout(go, 30); }); });
      }); });
    });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { parent.postMessage({ lv: 'ready' }, '*'); });
  }

  function auto() {
    if (params.get('lvrender') === '1') renderer();
    else if (params.get('lvteach') === '1') teach();
    else if (params.get('live')) student();
  }

  return { backend: backend, code: code, cleanCode: cleanCode, pushURL: pushURL, auto: auto, chatBox: chatBox, msgId: msgId };
})();
