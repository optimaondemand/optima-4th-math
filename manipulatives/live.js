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
    function depth(ks) { return ks[2] === 'work' ? 4 : 3; }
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
    var q = push.lesson ? 'lesson=' + encodeURIComponent(push.lesson) : 't=' + encodeURIComponent(push.t);
    return base + 'tool.html?' + q + '&st=1&live=' + c + '&ln=' + push.n + (!push.lesson && push.s ? '#s=' + push.s : '');
  }

  /* ---------- student side: runs inside tool.html when the URL has &live=CODE ---------- */
  function student() {
    var c = cleanCode(params.get('live')); if (!c || !window.OAOM) return;
    var me = {}; try { me = JSON.parse(sessionStorage.getItem('oaolive.me') || '{}'); } catch (e) {}
    if (me.code !== c || !me.name) { location.replace('live.html?join=' + c); return; }
    var be = backend(), ln = +params.get('ln') || 0, path, sendT = 0, lastSent = '', help = 0; /* help = when the student asked (0 = not asking) */
    document.body.classList.add('live-on');
    var bar = OAOM.el('div', { class: 'lv-bar om-noprint', role: 'status' }, '<span class="lv-dot" aria-hidden="true"></span><span><b>Live with your teacher</b> · ' + OAOM.esc(me.name) + '</span><span class="lv-sp"></span><button type="button" class="om-btn small" id="lv-help" aria-pressed="false">✋ <span class="lbl">I need help</span></button>');
    var top = document.querySelector('.om-top'); top.parentNode.insertBefore(bar, top.nextSibling);
    var cover = OAOM.el('div', { class: 'lv-cover', hidden: '' }); document.body.appendChild(cover);
    var app = document.getElementById('app');
    function shut(html) { cover.innerHTML = '<div class="lv-card" role="alertdialog" aria-modal="true">' + html + '</div>'; cover.hidden = false; app.inert = true; bar.inert = true; }
    function open() { cover.hidden = true; app.inert = false; bar.inert = false; }
    function snapshot() { var cur = OAOM.current(); if (!cur) return null; return { name: me.name, t: cur.id, s: OAOM.enc(cur.S), lesson: cur.lessonId || null, at: Date.now(), on: true, help: help }; }
    function send(force) {
      var w = snapshot(); if (!w || !path) return;
      var j = w.t + '|' + w.s + '|' + w.help; if (!force && j === lastSent) return; lastSent = j;
      be.set(path, w).catch(function () {});
    }
    function soon() { clearTimeout(sendT); sendT = setTimeout(send, 400); }
    var helpB = bar.querySelector('#lv-help');
    function paintHelp() { helpB.setAttribute('aria-pressed', help ? 'true' : 'false'); helpB.querySelector('.lbl').textContent = help ? 'Your teacher knows' : 'I need help'; }
    helpB.onclick = function () { help = help ? 0 : Date.now(); paintHelp(); send(true); };
    be.ready().then(function (uid) {
      path = 'live/' + c + '/work/' + uid;
      be.onLeave(path, { on: false });
      OAOM.watch(soon); send(true);
      setInterval(function () { send(true); }, 20000); /* still here */
      document.addEventListener('visibilitychange', function () { if (!document.hidden) send(true); });
      be.on('live/' + c + '/ctl', function (ctl) {
        if (!ctl || !ctl.open) { shut('<h2>Your teacher ended the live session.</h2><p>Great work today! You can close this tab.</p>'); return; }
        if (ctl.push && ctl.push.n !== ln) { location.replace(pushURL(c, ctl.push)); return; }
        if (ctl.pause) shut('<div class="lv-eyes" aria-hidden="true">👀</div><h2>Eyes on your teacher</h2><p>Your work is saved. It will come back in a moment.</p>');
        else if (!cover.hidden) open();
        if (help && ctl.cleared && ctl.cleared[uid] >= help) { help = 0; paintHelp(); send(true); }
      });
    }).catch(function () { bar.innerHTML = '<span><b>Live session:</b> we couldn’t connect. Check your internet and reload the page.</span>'; });
  }

  /* ---------- renderer: a hidden tool.html the teacher page uses to draw each student's screen ---------- */
  function renderer() {
    var busy = Promise.resolve();
    window.addEventListener('message', function (e) {
      var d = e.data || {}; if (d.lv !== 'render' || e.source !== parent) return;
      busy = busy.then(function () { return new Promise(function (ok) {
        var st = null; try { st = d.s ? OAOM.dec(d.s) : null; } catch (x) {}
        try { OAOM.mount(d.t, st || {}); } catch (x) { parent.postMessage({ lv: 'pic', key: d.key, err: 1 }, '*'); ok(); return; }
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
    else if (params.get('live')) student();
  }

  return { backend: backend, code: code, cleanCode: cleanCode, pushURL: pushURL, auto: auto };
})();
