/* ── OAOFrame: what part of the lesson is on the student's screen, even inside Canvas (10 Nov 2026) ──
   Canvas can show a lesson in one tall iframe: the CANVAS page scrolls, not the lesson, so position:fixed lands at the
   bottom of the lesson and scroll events never fire. Strips of invisible markers down the page + IntersectionObserver
   (which measures against the real browser window, cross-origin too) tell us which band of the lesson is visible.
   OAOFrame.tall() is true in that case; OAOFrame.vis() = {top, bottom} of the visible band in page coordinates;
   OAOFrame.on(fn) calls fn whenever it changes. Outside a tall frame: {top: scrollY, bottom: scrollY + innerHeight}. */
window.OAOFrame = window.OAOFrame || (function () {
  var subs = [], tall = false, box = null, io = null, rects = {}, V = null, STRIP = 80, t = 0;
  function isTall() { try { if (window.top === window.self) return false; } catch (e) {} return document.documentElement.scrollHeight <= innerHeight + 8; }
  function fire() { subs.forEach(function (f) { try { f(vis()); } catch (e) {} }); }
  function vis() { return tall && V ? V : { top: window.scrollY, bottom: window.scrollY + innerHeight }; }
  function calc() { var top = 1e9, bot = -1; for (var k in rects) { var r = rects[k]; if (r) { top = Math.min(top, r[0]); bot = Math.max(bot, r[1]); } } V = bot < 0 ? null : { top: top, bottom: bot }; fire(); }
  function setup() {
    if (io) { io.disconnect(); io = null; } if (box) { box.remove(); box = null; } rects = {};   /* measure without our own markers */
    var was = tall; tall = isTall(); document.documentElement.classList.toggle('oao-tall', tall);
    if (!tall || !('IntersectionObserver' in window)) { if (was !== tall) fire(); return; }
    var H = Math.max(document.body.scrollHeight, innerHeight) - 2, n = Math.ceil(H / STRIP), th = [0, .25, .5, .75, 1];
    box = document.createElement('div'); box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:' + H + 'px;pointer-events:none;visibility:hidden;z-index:-1';
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var i = e.target._i, y0 = i * STRIP; rects[i] = e.isIntersecting ? [y0 + (e.intersectionRect.top - e.boundingClientRect.top), y0 + (e.intersectionRect.bottom - e.boundingClientRect.top)] : null; });
      calc();
    }, { threshold: th });
    for (var i = 0; i < n; i++) { var s = document.createElement('div'); s._i = i; s.style.cssText = 'position:absolute;left:0;width:1px;top:' + (i * STRIP) + 'px;height:' + Math.min(STRIP, H - i * STRIP) + 'px'; box.appendChild(s); io.observe(s); }
    document.body.appendChild(box);
    if (was !== tall) fire();
  }
  function later() { clearTimeout(t); t = setTimeout(setup, 250); }
  addEventListener('resize', later); addEventListener('load', later);
  if (window.ResizeObserver) { try { new ResizeObserver(later).observe(document.documentElement); } catch (e) {} }
  if (document.readyState !== 'loading') later(); else document.addEventListener('DOMContentLoaded', later);
  addEventListener('scroll', fire, { passive: true });
  return { tall: function () { return tall; }, vis: vis, on: function (f) { subs.push(f); } };
})();

/* cw-guide.js — the guide on a ladder (classical layer, sparkle only; Bethany, 3 Nov 2026).
   A small sprite of the unit's guide climbs a ladder at the side of the page as the student scrolls.
   Click him: a short tip for the part of the page you are on, plus a question you can ask him.
   Little things along the ladder (a painting, a flying machine, a notebook) are decoration only.
   Data: CW_DATA.guide = {who, name, decor:[{at,kind,say}], top, bottom, fast, tabs:{tab:{say,ask}}, spots:[{sel,say,ask:[{q,a}]}]}
   Off in clean mode (body.pq-clean); a round button instead of the ladder when there is no room at the side. */
var CWGUIDE = (function () {
'use strict';
var G, root, rail, man, cv, ctx, pop, panel, btn, wall, deco = [], reduce = false;
var prog = 0, _u = 0, shown = 0, lastY = 0, lastT = 0, frame = 0, ft = 0, blink = 0, spot = null, seenSpot = {}, once = {}, popT = 0, flap = 0, compact = false;
var RAIL_W = 51, GAUGE_W = 69, MAN_H = 90, TOP = 0, BOT = 0, PAD = 6, PANEL_MIN = 70;
function padTop() { return G && G.ride === 'lift' ? 38 : (G && G.ride === 'gauge' ? 16 : PAD); }
/* the water gauge needs a wider lane than the ladder: the staff stands beside him, not behind him */
function railW() { return G && G.ride === 'gauge' ? GAUGE_W : RAIL_W; }
function manLeft() { return G && G.ride === 'gauge' ? GAUGE_W - RAIL_W : 0; }

function R(c, x, y, w, h, p) { p.fillStyle = c; p.fillRect(x | 0, y | 0, w | 0, h | 0); }
function mkc(w, h, fn) { return CWART.mk(w, h, fn, true); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* ── decoration art (small, still, 16-bit) ── */
var ART = {
  mona: function () { return mkc(30, 38, function (p) {
    R('#b8862a', 0, 0, 30, 38, p); R('#e2b84e', 1, 1, 28, 1, p); R('#7a5418', 1, 36, 28, 1, p);
    R('#55603f', 3, 3, 24, 32, p); R('#7d8a63', 3, 3, 24, 9, p); R('#8f9b74', 3, 6, 24, 2, p); R('#6a7650', 3, 12, 24, 4, p);
    R('#2a1c12', 10, 6, 10, 16, p); R('#2a1c12', 8, 12, 14, 10, p);                        // hair
    R('#d6ad78', 11, 8, 8, 10, p); R('#c4986a', 11, 16, 8, 2, p);                         // face
    R('#3a2a1a', 12, 11, 2, 1, p); R('#3a2a1a', 16, 11, 2, 1, p); R('#a87458', 14, 15, 3, 1, p);
    for (var y = 20; y < 35; y++) { var hw = 5 + Math.floor((y - 20) / 2); R('#3b2f1e', 15 - hw, y, hw * 2, 1, p); }
    R('#d6ad78', 13, 19, 4, 3, p); R('#d6ad78', 10, 29, 10, 3, p); R('#c4986a', 10, 31, 10, 1, p);
  }); },
  flyer: function (up) { return mkc(44, 30, function (p) {
    var wy = up ? 3 : 20;
    for (var i = 0; i < 18; i++) {                                                          // wings
      var t = i / 17, y0 = Math.round(14 + (wy - 14) * t), h = Math.max(2, Math.round(9 * (1 - t)) + 2);
      R('#efe0bb', 20 - i, y0, 1, h, p); R('#efe0bb', 23 + i, y0, 1, h, p);
      if (i % 4 === 0) { R('#8a6a4a', 20 - i, y0, 1, h, p); R('#8a6a4a', 23 + i, y0, 1, h, p); }
    }
    R('#6b4a2a', 20, 9, 4, 14, p); R('#8a6a4a', 21, 9, 2, 14, p);                           // body
    R('#6b4a2a', 14, 23, 16, 2, p); R('#6b4a2a', 21, 25, 2, 4, p);                           // frame
  }); },
  note: function () { return mkc(34, 24, function (p) {
    R('#8a6a4a', 0, 2, 34, 22, p); R('#f4ead5', 1, 1, 15, 21, p); R('#f4ead5', 18, 1, 15, 21, p); R('#d9c9a3', 16, 1, 2, 22, p);
    for (var i = 0; i < 5; i++) R('#9a7a5a', 3, 4 + i * 3, 9 - (i % 2) * 3, 1, p);
    R('#9a7a5a', 21, 4, 9, 1, p); R('#9a7a5a', 21, 7, 6, 1, p);
    for (var a = 0; a < 16; a++) { var x = 25 + Math.round(4 * Math.cos(a / 16 * 6.283)), y = 15 + Math.round(4 * Math.sin(a / 16 * 6.283)); R('#6b4f35', x, y, 1, 1, p); }
    R('#6b4f35', 25, 15, 1, 1, p);
  }); },
  /* the silver lyre Leonardo made, shaped like a horse's head, which he brought to the Sforza court in Milan.
     Vasari records that he made it and played it; here it is a small keepsake on the page. */
  /* Simon Stevin's brass rod, notched into ten equal parts: the tenths made into a thing you can hold. */
  rod: function () { return mkc(10, 40, function (p) {
    var br='#b9892f', lit='#e6bd55', dk='#7a5a18';
    R(br,3,2,4,36,p);R(lit,3,2,1,36,p);R(dk,6,2,1,36,p);
    for(var n=0;n<=10;n++){var y=3+Math.round(n*3.3);R(dk,2,y,6,1,p);R(lit,2,y,1,1,p);}
    R('#8a6a2a',2,0,6,3,p);R('#8a6a2a',2,37,6,3,p);R('#e6bd55',2,0,6,1,p);
  }); },
  /* ── Unit 13 keepsakes (Stevin in Plantijn's print shop, Leiden 1585): one per lesson ── */
  /* the title page of De Thiende, printed in Leiden by Christoffel Plantijn, 1585 */
  /* ── Unit 15 keepsake (al-Biruni on the hill near Nandana, about 1020): a brass astrolabe, its rim marked all the way
     round and its sighting arm across the middle ── */
  /* ── Unit 16 keepsake (Abu'l-Wafa with the craftsmen of Baghdad, about 990): a compass and a straightedge ── */
  compass: function () { return mkc(28, 36, function (p) {
    R('#8a6a2a', 3, 31, 22, 3, p); R('#e6bd55', 3, 31, 22, 1, p);
    for (var i = 0; i < 24; i++) { R('#7a7f84', 13 - Math.round(i * 0.35), 4 + i, 2, 1, p); R('#7a7f84', 14 + Math.round(i * 0.35), 4 + i, 2, 1, p); }
    R('#b9892f', 12, 1, 5, 4, p); R('#e6bd55', 13, 1, 3, 1, p); R('#2b2118', 5, 28, 1, 2, p);
  }); },
  /* ── Unit 17 keepsake (Dürer in Nuremberg, 1525): a paper net of a cube, cut out and ready to fold ── */
  cubenet: function () { return mkc(30, 36, function (p) {
    var P = '#fbf6e8', E = '#8a6a2a';
    [[10, 1], [10, 10], [1, 10], [19, 10], [10, 19], [10, 28]].forEach(function (q) { R(E, q[0], q[1], 9, 8, p); R(P, q[0] + 1, q[1] + 1, 7, 6, p); });
    R('#E0703A', 11, 11, 7, 6, p);
  }); },
  astrolabe: function () { return mkc(30, 36, function (p) {
    R('#7a5a18', 13, 0, 4, 5, p); R('#e6bd55', 14, 1, 2, 3, p);
    for (var a = 0; a < 72; a++) { var t = a / 72 * 6.283, x = 15 + Math.round(13 * Math.cos(t)), y = 20 + Math.round(13 * Math.sin(t)); R('#b9892f', x, y, 2, 2, p); }
    for (var b = 0; b < 36; b++) { var u = b / 36 * 6.283, xx = 16 + Math.round(10 * Math.cos(u)), yy = 21 + Math.round(10 * Math.sin(u)); R(b % 3 ? '#e6bd55' : '#7a5a18', xx, yy, 1, 1, p); }
    R('#d4a63e', 5, 20, 22, 2, p); R('#7a5a18', 15, 10, 2, 22, p); R('#f0d37a', 15, 20, 2, 2, p);
  }); },
  thiende: function () { return mkc(26, 34, function (p) {
    R('#8a6a4a', 0, 0, 26, 34, p); R('#f4ecd8', 1, 1, 24, 32, p); R('#ddd0b0', 24, 1, 1, 32, p);
    R('#3a2a1a', 6, 4, 14, 3, p); R('#7a5a3a', 8, 9, 10, 1, p); R('#7a5a3a', 5, 11, 16, 1, p); R('#7a5a3a', 7, 13, 12, 1, p);
    R('#b9892f', 10, 17, 6, 6, p); R('#f4ecd8', 12, 19, 2, 2, p);                       // the printer's mark
    R('#7a5a3a', 8, 26, 10, 1, p); R('#3a2a1a', 9, 29, 8, 2, p);
  }); },
  /* a wine-gauger's rod: a long staff marked in equal parts, dipped into a cask to read how full it is */
  gaugerod: function () { return mkc(10, 42, function (p) {
    R('#7a5133', 3, 0, 4, 42, p); R('#a8794a', 3, 0, 1, 42, p); R('#5a3a22', 6, 0, 1, 42, p);
    for (var n = 0; n <= 10; n++) { var y = 2 + Math.round(n * 3.8); R('#2e1c10', 2, y, 6, 1, p); }
    R('#3f7f99', 3, 30, 4, 12, p); R('#9fd3de', 2, 30, 6, 1, p);
  }); },
  /* a wooden cask tap: the spigot a gauger opens to draw off a measure */
  tap: function () { return mkc(24, 22, function (p) {
    R('#6b4a2a', 0, 6, 12, 10, p); R('#8a6a4a', 0, 6, 12, 2, p); R('#4a2e1a', 0, 14, 12, 2, p);
    R('#b9892f', 11, 8, 9, 5, p); R('#e6bd55', 11, 8, 9, 1, p); R('#b9892f', 16, 2, 3, 6, p); R('#e6bd55', 15, 1, 5, 2, p);
    R('#b9892f', 18, 12, 2, 5, p); R('#6fc6e2', 18, 17, 2, 4, p);
  }); },
  /* a block of type with Stevin's circled place marks: he wrote a little circled number after each digit */
  typeblock: function () { return mkc(30, 20, function (p) {
    R('#5a5f66', 0, 4, 30, 16, p); R('#8a8f96', 0, 4, 30, 2, p); R('#3a3f47', 0, 18, 30, 2, p);
    for (var k = 0; k < 3; k++) { var x = 3 + k * 9;
      R('#c7ccd4', x, 7, 3, 6, p); R('#c7ccd4', x + 4, 6, 4, 1, p); R('#c7ccd4', x + 4, 9, 4, 1, p); R('#c7ccd4', x + 4, 6, 1, 4, p); R('#c7ccd4', x + 7, 6, 1, 4, p); }
    R('#7a5a3a', 0, 0, 30, 4, p); R('#a8794a', 0, 0, 30, 1, p);
  }); },
  /* a merchant's balance for weighing coins */
  coinscale: function () { return mkc(34, 30, function (p) {
    R('#7a5133', 16, 4, 2, 22, p); R('#5a3a22', 10, 26, 14, 3, p); R('#b9892f', 3, 5, 28, 2, p); R('#e6bd55', 3, 5, 28, 1, p);
    R('#8a6a2a', 4, 7, 1, 9, p); R('#8a6a2a', 29, 7, 1, 9, p);
    R('#b9892f', 0, 16, 10, 2, p); R('#b9892f', 24, 16, 10, 2, p); R('#c7ccd4', 2, 13, 3, 3, p); R('#c7ccd4', 6, 14, 3, 2, p); R('#c48a4a', 27, 14, 3, 2, p);
  }); },
  /* a surveyor's chain: iron links, with a brass tag every few links */
  chain: function () { return mkc(16, 42, function (p) {
    for (var k = 0; k < 10; k++) { var y = 1 + k * 4; R('#6a6f76', 5, y, 6, 4, p); R('#9aa0a8', 6, y + 1, 4, 2, p); R('#3a3f47', 7, y + 1, 2, 2, p); if (k % 5 === 4) R('#e6bd55', 11, y + 1, 3, 2, p); }
    R('#7a5133', 2, 40, 12, 2, p);
  }); },
  /* the 1792 U.S. half disme: the decimal coins Stevin asked for, struck about two hundred years later */
  halfdisme: function () { return mkc(24, 24, function (p) {
    for (var y = 0; y < 24; y++) for (var x = 0; x < 24; x++) { var d = (x - 11.5) * (x - 11.5) + (y - 11.5) * (y - 11.5);
      if (d < 132) R(d > 100 ? '#8f949c' : (x + y < 20 ? '#e6e9ee' : '#c7ccd4'), x, y, 1, 1, p); }
    R('#8f949c', 8, 7, 7, 8, p); R('#c7ccd4', 9, 8, 5, 6, p); R('#8f949c', 13, 6, 3, 5, p);             // Liberty's head
    R('#6a6f76', 6, 17, 12, 1, p);
  }); },
  lyre: function () { return mkc(28, 36, function (p) {
    var sil = '#c7ccd4', lit = '#e6e9ee', dark = '#8f949c', str = '#d9c98a', wood = '#6b4a2a';
    R(sil, 8, 24, 12, 9, p); R(lit, 8, 24, 12, 2, p); R(dark, 8, 31, 12, 2, p); R(dark, 8, 24, 1, 9, p); R(lit, 19, 24, 1, 9, p);
    R('#5a606a', 11, 27, 6, 3, p);
    for (var y = 5; y < 24; y++) { var sp = Math.round(3 + (24 - y) * 0.42);
      R(sil, 13 - sp, y, 2, 1, p); R(lit, 13 - sp, y, 1, 1, p);
      R(sil, 12 + sp, y, 2, 1, p); R(dark, 13 + sp, y, 1, 1, p); }
    R(sil, 18, 2, 7, 6, p); R(lit, 18, 2, 7, 1, p); R(sil, 24, 4, 3, 3, p);
    R('#3a3f47', 24, 4, 1, 1, p);
    R(sil, 18, 0, 2, 3, p); R(sil, 21, 0, 2, 3, p);
    R(wood, 6, 6, 16, 2, p); R('#8a6a4a', 6, 6, 16, 1, p);
    for (var sx = 9; sx <= 17; sx += 2) R(str, sx, 8, 1, 16, p);
  }); },
  /* the Duke's great horse: the full-size CLAY model Leonardo built for the bronze monument.
     It was standing in Milan in 1495; the bronze was taken for cannon and the statue was never cast. */
  horse: function () { return mkc(40, 36, function (p) {
    var clay = '#c08f5e', lit = '#d6a87a', dark = '#8a6134', hoof = '#5e411f';
    R('#9a8871', 2, 32, 36, 4, p); R('#b3a28c', 2, 32, 36, 1, p);                      // the wooden stand
    R(clay, 10, 14, 20, 10, p); R(lit, 10, 14, 20, 2, p); R(dark, 10, 22, 20, 2, p);   // barrel
    R(clay, 7, 15, 4, 8, p); R(dark, 7, 21, 4, 2, p);                                   // rump
    R(clay, 27, 15, 5, 8, p);                                                           // chest
    R(clay, 28, 7, 6, 9, p); R(lit, 32, 7, 2, 9, p);                                    // neck
    R(clay, 30, 3, 8, 6, p); R(clay, 36, 6, 3, 4, p); R(lit, 30, 3, 8, 1, p);            // head and muzzle
    R(hoof, 37, 7, 1, 1, p); R(dark, 34, 5, 1, 1, p);                                    // nostril, eye
    R(clay, 31, 1, 2, 2, p); R(clay, 34, 1, 2, 2, p);                                    // ears
    R(dark, 27, 3, 3, 12, p); R('#6f4d29', 28, 5, 1, 9, p);                              // mane
    R(dark, 5, 14, 2, 11, p); R('#6f4d29', 5, 20, 2, 5, p);                              // tail
    [9, 13, 24, 28].forEach(function (x) { R(clay, x, 24, 3, 8, p); R(hoof, x, 31, 3, 1, p); });
    R(dark, 13, 24, 1, 8, p); R(dark, 28, 24, 1, 8, p);
  }); }
};

/* ── the guide on the ladder: his back to us while he climbs, turns to look when the student stops ── */
var BACK = {}, ropes = [];
function backView(f) {
  if (BACK[f]) return BACK[f];
  var robe = G.robe || '#c4626e', shade = G.robeShade || '#9e4552', cap = G.cap || '#5b2a33', hair = G.hair || '#6b4f35', skin = '#e8b98f';
  return (BACK[f] = CWART.mk(34, 60, function (p) {
    var cx = 17, up = f % 2;
    // arms first (behind the robe at the shoulder): one hand high on a rail, one low
    [[-1, up ? 8 : 26, 1], [1, up ? 26 : 8, 31]].forEach(function (a) {
      var sx = cx + a[0] * 6, sy = 21, hx = a[2], hy = a[1], n = 10;
      for (var k = 0; k <= n; k++) R(k % 3 ? robe : shade, Math.round(sx + (hx - sx) * k / n) - 1, Math.round(sy + (hy - sy) * k / n), 3, 3, p);
      R(skin, hx, hy - 1, 3, 3, p);
    });
    // legs: one foot up a rung, one foot down
    var lA = (G.ride === 'lift') ? 56 : (up ? 52 : 56), lB = (G.ride === 'lift') ? 56 : (up ? 56 : 52);
    R('#3b2a3a', cx - 4, 44, 3, lA - 44, p); R('#2a1c14', cx - 5, lA - 1, 4, 2, p);
    R('#3b2a3a', cx + 1, 44, 3, lB - 44, p); R('#2a1c14', cx + 1, lB - 1, 4, 2, p);
    // robe from behind
    for (var y = 17; y < 46; y++) { var hw = 6 + Math.floor((y - 18) / 7); R(robe, cx - hw, y, hw * 2 + 1, 1, p); R(shade, cx + hw - 1, y, 2, 1, p); }
    R(shade, cx, 31, 1, 14, p); R('#4a2e1a', cx - 8, 30, 17, 2, p);
    // head from behind: cap and long hair, no face
    R(hair, cx - 5, 4, 11, 14, p); R('#5a3f28', cx - 2, 6, 1, 11, p); R('#5a3f28', cx + 2, 6, 1, 11, p);
    R(cap, cx - 6, 1, 13, 4, p); R('#7a3a45', cx - 4, 0, 9, 2, p); R('#43202a', cx - 6, 4, 13, 1, p);
  }, true));
}
var still = 0;
function drawMan() {
  var who = G.who || 'leo';
  ctx.clearRect(0, 0, 34, 60);
  if (still < 260 && !reduce && G.ride !== 'gauge') { ctx.drawImage(backView(frame), 0, 0); return; }
  var s = CWART.person(who, 0, blink > 0, popT > 0); ctx.drawImage(s, 2, 2);   /* facing the reader */
  if (G.idle === 'none') return;
  /* waiting to be clicked: he writes in his notebook (Bethany, 3 Nov 2026). Every few seconds he lifts the quill and looks up. */
  var now = performance.now() / 1000, cyc = now % 7, writing = panel.hidden && cyc < 5.6 && !reduce;
  R('#3f2716', 8, 24, 14, 10, ctx); R('#6b4a2a', 9, 25, 12, 8, ctx);                          // cover
  R('#f4ead5', 9, 25, 5, 7, ctx); R('#f4ead5', 15, 25, 5, 7, ctx); R('#c9b48a', 14, 25, 1, 8, ctx);  // pages + spine
  var done = writing ? cyc / 5.6 : 1, rows = 6, k, w;                                           // ink lines fill the pages, then a fresh page
  for (k = 0; k < rows; k++) { w = Math.max(0, Math.min(4, Math.round((done * rows - k) * 4))); if (w) R('#7a5a3a', k < 3 ? 10 : 16, 26 + (k % 3) * 2, w, 1, ctx); }
  var row = Math.min(rows - 1, Math.floor(done * rows)), px = (row < 3 ? 10 : 16) + Math.min(4, Math.round((done * rows - row) * 4)), py = 26 + (row % 3) * 2;
  if (!writing) { px = 21; py = 23; }                                                           // quill lifted
  else py += (Math.floor(now * 9) % 2);                                                         // a little scratch-scratch
  for (k = 0; k < 7; k++) R(k < 2 ? '#3a2a1a' : '#f4efe2', px + Math.round(k * 0.7), py - k, 1, 1, ctx);   // quill
  R('#e8b98f', px + 1, py - 2, 2, 2, ctx);                                                       // his hand on it
}

/* the pulley lift (Leonardo drew many hoists): beam + spinning wheel at the top, ropes down to his plank */
var wheelA = 0, wheelCv = null;
function drawWheel() {
  if (!wheelCv) return; var p = wheelCv.getContext('2d'); p.clearRect(0, 0, 34, 22);
  R('#5a3a22', 0, 1, 34, 4, p); R('#7a5133', 0, 1, 34, 1, p); R('#3f2716', 0, 4, 34, 1, p);    // beam
  R('#3f2716', 16, 5, 2, 2, p);                                                                  // axle bracket
  var cx = 17, cy = 13, r = 7, k;
  for (k = 0; k < 48; k++) { var a = k / 48 * 6.283; R('#6b4a2a', Math.round(cx - 0.5 + r * Math.cos(a)), Math.round(cy - 0.5 + r * Math.sin(a)), 1, 1, p); }
  for (k = 0; k < 4; k++) { var b = wheelA + k * Math.PI / 2; for (var t = 1; t < r; t++) R('#a07a48', Math.round(cx - 0.5 + t * Math.cos(b)), Math.round(cy - 0.5 + t * Math.sin(b)), 1, 1, p); }
  R('#3f2716', cx - 1, cy - 1, 2, 2, p);
}
/* ── Stevin's water gauge (4.12.01) ──
   A measuring staff beside the lesson, marked in TEN equal parts from the bed to the full mark, and the canal
   below it. He floats on the water: the level falls as the student reads down the page, and every tenth below
   the water line fills gold, so his ride IS the lesson's tenths model. Drawn at 1.5x like the rest of the art. */
var gaugeCv = null;
function drawGauge() {
  if (!gaugeCv) return;
  var Hc = Math.max(60, Math.round(railH() / 1.5)), p = gaugeCv.getContext('2d');
  if (gaugeCv.height !== Hc) gaugeCv.height = Hc;
  p.imageSmoothingEnabled = false; p.clearRect(0, 0, 46, Hc);
  var hi = (padTop() + MAN_H - 12) / 1.5,              /* the water line with him at the top: the full mark */
      lo = (railH() - PAD - 12) / 1.5,                 /* the water line with him at the bottom: the bed */
      ln = (manY() + MAN_H - 12) / 1.5, i, y0, y1, fy, ty;
  if (lo - hi < 20) return;
  R('#3b6f80', 0, ln, 46, Hc - ln, p);                                                   /* the canal */
  R('#4f8798', 0, ln, 46, 3, p); R('#9fd3de', 0, ln, 46, 1, p);
  for (var w = ln + 8; w < Hc; w += 11) R('#4f8798', (w % 22 < 11 ? 3 : 24), w, 15, 1, p);   /* ripples */
  R('#5c4026', 4, hi - 10, 11, Hc - (hi - 10), p); R('#7d5c38', 4, hi - 10, 1, Hc - (hi - 10), p); R('#3f2a16', 14, hi - 10, 1, Hc - (hi - 10), p);
  R('#f1e6cc', 6, hi - 7, 8, Hc - (hi - 7), p);                                          /* the painted face */
  var step = (lo - hi) / 10;
  for (i = 0; i < 10; i++) {                                                             /* every tenth below the water fills */
    y1 = lo - i * step; y0 = y1 - step; fy = Math.max(y0, Math.min(y1, ln));
    if (y1 - fy > 0.5) { R('#d9a832', 6, fy, 8, y1 - fy, p); R('#f0c64f', 6, fy, 8, 1, p); }
  }
  for (i = 0; i <= 10; i++) { ty = Math.round(lo - i * step); R('#3f2a16', 3, ty, 13, 1, p); if (i % 5 === 0) R('#3f2a16', 1, ty, 17, 1, p); }
  R('#b9892f', 3, hi - 11, 13, 4, p); R('#e6bd55', 3, hi - 11, 13, 1, p);                /* brass cap on the full mark */
}

/* a close-up face that fills its box (head and beard only), for the help card and the Ask button */
function face(cnv, talk) {
  var who = G.who || 'leo', sp = CWART.person(who, 0, 0, !!talk), p = cnv.getContext('2d');
  cnv.width = 20; cnv.height = 20; p.imageSmoothingEnabled = false;
  R('#e9d9b4', 0, 0, 20, 20, p); R('#d9c49a', 0, 14, 20, 6, p);
  p.drawImage(sp, Math.round(sp.width / 2) - 10, 0, 20, 20, 0, 0, 20, 20);
}
function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
function build() {
  root = el('<div class="cwg"></div>');
  rail = el('<div class="cwg-rail"></div>');
  root.appendChild(rail);
  (G.decor || []).forEach(function (d) {
    var c = ART[d.kind] ? ART[d.kind](false) : null; if (!c) return;
    if (!wall) { wall = el('<div class="cwg-wall" aria-hidden="true"></div>'); root.appendChild(wall); }
    c.className = 'cwg-deco cwg-' + d.kind; c.setAttribute('aria-hidden', 'true'); wall.appendChild(c);   /* on the page: it scrolls by (Bethany, 3 Nov 2026) */
    deco.push({ d: d, c: c, up: d.kind === 'flyer' ? ART.flyer(true) : null, down: d.kind === 'flyer' ? ART.flyer(false) : null });
  });
  if (G.ride === 'lift') {
    root.classList.add('cwg-lift');
    wheelCv = document.createElement('canvas'); wheelCv.width = 34; wheelCv.height = 22; wheelCv.className = 'cwg-wheel'; wheelCv.setAttribute('aria-hidden', 'true'); rail.appendChild(wheelCv);
    ropes = [el('<div class="cwg-rope l" aria-hidden="true"></div>'), el('<div class="cwg-rope r" aria-hidden="true"></div>')]; ropes.forEach(function (r) { rail.appendChild(r); });
    drawWheel();
  } else if (G.ride === 'gauge') {
    root.classList.add('cwg-gauge');
    gaugeCv = document.createElement('canvas'); gaugeCv.width = 46; gaugeCv.height = 400;
    gaugeCv.className = 'cwg-staff'; gaugeCv.setAttribute('aria-hidden', 'true'); rail.appendChild(gaugeCv);
  }
  man = el('<button type="button" class="cwg-man" aria-haspopup="dialog" aria-expanded="false"></button>');
  man.setAttribute('aria-label', 'Ask ' + (G.name || 'the guide') + ' for help');
  cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.width = 34; cv.height = 60; ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
  man.appendChild(cv); rail.appendChild(man);
  pop = el('<div class="cwg-pop" role="status" hidden></div>'); rail.appendChild(pop);
  btn = el('<button type="button" class="cwg-btn" aria-haspopup="dialog" aria-expanded="false"><canvas width="40" height="40" aria-hidden="true"></canvas><span>Ask</span></button>');
  btn.setAttribute('aria-label', 'Ask ' + (G.name || 'the guide') + ' for help');
  face(btn.querySelector('canvas')); root.appendChild(btn);
  panel = el('<div class="cwg-panel" role="dialog" hidden></div>'); panel.setAttribute('aria-label', (G.name || 'Guide') + ' helps'); root.appendChild(panel);
  document.body.appendChild(root);
  man.onclick = btn.onclick = function () { panel.hidden ? open() : close(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { close(); (compact ? btn : man).focus(); } });
  document.addEventListener('click', function (e) { if (!panel.hidden && !root.contains(e.target)) close(); });
}

/* ── which part of the page is the student looking at? ── */
function activeTab() { var a = document.querySelector('.tab-btn.active'); return a ? a.getAttribute('data-tab') : ''; }
function findSpot() {
  var vt = 0, vb = innerHeight; if (tallF()) { var v = OAOFrame.vis(); vt = v.top - scrollY; vb = v.bottom - scrollY; }   /* what the student can see */
  var best = null, line = vt + (vb - vt) * 0.4, bd = 1e9;
  (G.spots || []).forEach(function (s) {
    var e = document.querySelector(s.sel); if (!e || !e.offsetParent) return;
    var r = e.getBoundingClientRect(); if (r.bottom < vt + 60 || r.top > vb) return;
    var d = (r.top <= line && r.bottom >= line) ? 0 : Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line));
    if (d < bd) { bd = d; best = s; }
  });
  return best || (G.tabs || {})[activeTab()] || G.start || null;
}

function say(t, ms) { pop.textContent = t; pop.hidden = false; popT = ms || 1800; }
function open() {
  var s = findSpot() || {}, asks = s.ask || [];
  panel.innerHTML = '<div class="cwg-hd"><canvas aria-hidden="true"></canvas><div class="cwg-who"><b>' + esc(G.name || '') + '</b><small>' + esc(G.role || 'Your guide') + '</small></div><button type="button" class="cwg-x" aria-label="Close">✕</button></div>' +
    '<p class="cwg-say">' + (s.say || G.hello || '') + '</p>' +
    (asks.length ? '<div class="cwg-qs"><div class="cwg-ql">Ask me</div>' + asks.map(function (a, i) { return '<div class="cwg-qa"><button type="button" class="cwg-q" data-i="' + i + '" aria-expanded="false">' + esc(a.q) + '</button><div class="cwg-a" hidden>' + a.a + '</div></div>'; }).join('') + '</div>' : '');
  face(panel.querySelector('canvas'), true);
  panel.querySelector('.cwg-x').onclick = function () { close(); (compact ? btn : man).focus(); };
  [].slice.call(panel.querySelectorAll('.cwg-q')).forEach(function (b) {     /* the answer opens right under its question */
    b.onclick = function () { var box = b.nextElementSibling, on = box.hidden; box.hidden = !on; b.setAttribute('aria-expanded', String(on)); b.classList.toggle('on', on); place(); };
  });
  panel.hidden = false; man.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-expanded', 'true'); place();
  pop.hidden = true; var f = panel.querySelector('.cwg-q') || panel.querySelector('.cwg-x'); try { f.focus({ preventScroll: true }); } catch (e) {}
}
function close() { panel.hidden = true; man.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-expanded', 'false'); }

/* ── layout: the ladder needs a gutter beside the lesson; otherwise a round button ── */
/* In Canvas the lesson fills almost the whole frame, so the side margin is thin. When the margin is too thin
   for him, the page makes a lane for him right beside the lesson (the lesson gets a little narrower);
   only on small screens does he become the round "Ask" button. */
function lane() { return railW() + 26; }
function layout() {
  var LANE = lane(); document.documentElement.style.setProperty('--cwg-lane', LANE + 'px');
  var de = document.documentElement, host = document.querySelector('.tab-panel'), box = host ? host.parentElement : null;
  de.classList.remove('cwg-lane'); de.classList.remove('cwg-left');
  var gutter = innerWidth - (box ? box.getBoundingClientRect().right : innerWidth);
  /* Porter (2 Dec 2026): in Canvas the guide must show. Too little room on the right? First move the lesson over to the
     left (less white space there, all of it on his side); still too little? the lesson gets a little narrower. Only a
     phone-sized frame makes him the round Ask button. A tall Canvas frame no longer does: his lift rides the part of
     the lesson the student can see (OAOFrame.vis). */
  compact = innerWidth < 760 || (innerHeight < 420 && !tallF());
  if (!compact && gutter < LANE) { de.classList.add('cwg-left'); gutter = innerWidth - (box ? box.getBoundingClientRect().right : innerWidth); }
  if (!compact && gutter < LANE) { de.classList.add('cwg-lane'); gutter = innerWidth - (box ? box.getBoundingClientRect().right : innerWidth); }
  root.classList.toggle('cwg-compact', compact);
  if (!compact) rail.style.right = Math.max(4, Math.min(gutter - railW() - 12, Math.round((gutter - railW()) / 2))) + 'px';   /* close to the lesson */
  if (wall && !compact) {                     /* hang each keepsake on the page, in the lift's lane: at its section (d.sel) or part way down (d.at) */
    var rr = rail.getBoundingClientRect(), docH = document.documentElement.scrollHeight, tabEl = document.querySelector('.tab-panel.active') || document.body;
    deco.forEach(function (o) {
      var e = o.d.sel && tabEl.querySelector(o.d.sel), y = e && e.offsetParent ? e.getBoundingClientRect().top + scrollY : Math.round((o.d.at || 0.5) * docH);
      o.c.style.left = Math.round(rr.left + scrollX + manLeft() + RAIL_W / 2 - o.c.offsetWidth / 2) + 'px'; o.c.style.top = Math.round(y) + 'px';
    });
  }
  place();
}
function band() { var v = OAOFrame.vis(); return { top: v.top, h: Math.max(200, v.bottom - v.top) }; }   /* a tall frame: the part the student can see */
function railH() { return (tallF() ? band().h : innerHeight) - TOP - BOT; }
function manY() { return padTop() + Math.round(shown * (railH() - MAN_H - padTop() - PAD)); }
function tallF() { return !!(window.OAOFrame && OAOFrame.tall()); }
function place() {
  if (tallF()) { var bd = band(); rail.style.top = Math.round(bd.top) + 'px'; rail.style.height = Math.round(bd.h) + 'px'; } else { rail.style.top = ''; rail.style.height = ''; }
  var y = manY();
  man.style.top = y + 'px'; pop.style.top = (y - 4) + 'px';
  ropes.forEach(function (r) { r.style.height = Math.max(0, y + MAN_H - 8 - 7) + 'px'; });
  if (gaugeCv) drawGauge();
  if (compact && tallF()) { var vb = OAOFrame.vis(); btn.style.top = (vb.bottom - (btn.offsetHeight || 70) - 12) + 'px'; } else btn.style.top = '';
  if (!panel.hidden) {
    if (compact && tallF()) { var v = OAOFrame.vis(), bh = btn.offsetHeight || 70; panel.style.right = ''; panel.style.top = Math.max(v.top + 10, v.bottom - bh - 24 - panel.offsetHeight) + 'px'; }
    else if (compact) { panel.style.top = ''; panel.style.right = ''; }
    else if (tallF()) { var b2 = band(); panel.style.top = Math.round(b2.top + Math.min(b2.h - panel.offsetHeight - 10, Math.max(PANEL_MIN, TOP + y - 10))) + 'px'; panel.style.right = (parseInt(rail.style.right, 10) + railW() + 10) + 'px'; }
    else { panel.style.top = Math.min(innerHeight - panel.offsetHeight - 10, Math.max(PANEL_MIN, TOP + y - 10)) + 'px'; panel.style.right = (parseInt(rail.style.right, 10) + railW() + 10) + 'px'; }
  }
}

/* ── scrolling: climb, react, notice things on the way ── */
function onScroll() {
  var tl = tallF(), bd = tl ? band() : null, max = Math.max(1, document.documentElement.scrollHeight - (tl ? bd.h : innerHeight)), now = performance.now(), y = tl ? bd.top : scrollY;
  prog = Math.min(1, Math.max(0, y / max));
  var v = Math.abs(y - lastY) / Math.max(16, now - lastT) * 1000; lastY = y; lastT = now;
  if (prog < 0.01 && !once.top && G.top) { once.top = 1; say(G.top, 2200); }
  if (prog > 0.99 && !once.bottom && G.bottom) { once.bottom = 1; say(G.bottom, 2600); }
  if (reduce) { shown = prog; place(); }
}
function tick(t) {
  var dt = Math.min(64, t - (tick.t || t)); tick.t = t;
  if (document.hidden || document.body.classList.contains('pq-clean')) { setTimeout(function () { requestAnimationFrame(tick); }, 500); return; }   /* asleep (audit) */
  if (!reduce) {
    var moving = Math.abs(prog - shown) > 0.0015;
    shown += (prog - shown) * 0.12;
    if (moving) { still = 0; ft += dt; if (ft > 140) { ft = 0; frame++; } if (wheelCv) { wheelA += (prog > shown ? 1 : -1) * dt * 0.008; drawWheel(); } } else still += dt;
    deco.forEach(function (o) {                                                               // he notices things as he passes them
      var r = o.c.getBoundingClientRect(), m = man.getBoundingClientRect(), near = r.bottom > m.top - 10 && r.top < m.bottom + 10;
      if (near && !o.seen && !compact) { o.seen = 1; if (o.d.say) say(o.d.say, 1600); if (o.up) flap = 1400; }
      if (!near && (r.bottom < m.top - 160 || r.top > m.bottom + 160)) o.seen = 0;
    });
    if (flap > 0) { flap -= dt; deco.forEach(function (o) { if (o.up) { var c = o.c.getContext('2d'); c.clearRect(0, 0, 44, 30); c.drawImage((Math.floor(flap / 180) % 2) ? o.up : o.down, 0, 0); } }); }
  }
  if (Math.random() < 0.004) blink = 140; if (blink > 0) blink -= dt;
  if (popT > 0) { popT -= dt; if (popT <= 0) pop.hidden = true; }
  var busy = Math.abs(prog - shown) > 0.0015 || still < 300 || popT > 0 || flap > 0;
  if (!compact && (busy || (tick.d = (tick.d || 0) + dt) > 120)) { tick.d = 0; place(); drawMan(); }   /* idle: ~8 frames a second */
  if ((tick.h = (tick.h || 0) + dt) > 200) { tick.h = 0; checkHop(); var dh = document.documentElement.scrollHeight; if (dh !== tick.dh) { tick.dh = dh; layout(); } }   /* the page grew or shrank: re-hang the keepsake */
  /* a quiet "?" once per section the student stays on, so they know he can help there */
  var s = findSpot();
  if (s !== spot) {                       /* a new part of the page: his old message goes away (Bethany, 3 Nov 2026) */
    var had = spot; spot = s; spot && (spot._t = t);
    if (had) { if (!panel.hidden) close(); if (popT > 0 && /Ask me/.test(pop.textContent)) { popT = 0; pop.hidden = true; } }
  }
  else if (s && s.ask && !seenSpot[s.sel || s.say] && t - s._t > 7000 && panel.hidden && popT <= 0) { seenSpot[s.sel || s.say] = 1; say('💡 Ask me!', 2200); }
  requestAnimationFrame(tick);
}

/* ── he hops into a workshop window (Bethany, 3 Nov 2026) ──
   The first time a window is on screen, he hops off the lift into it (the window has its own Leonardo);
   when the window scrolls away, he hops back onto the plank. Once per window per student, short, silent,
   never on small screens or with reduced motion. */
var away = null, fly = null, flyCv = null, HOPKEY = 'cwg-hop:' + location.pathname;
function hopped(id) { try { return (JSON.parse(localStorage.getItem(HOPKEY) || '{}'))[id]; } catch (e) { return false; } }
function markHop(id) { try { var o = JSON.parse(localStorage.getItem(HOPKEY) || '{}'); o[id] = 1; localStorage.setItem(HOPKEY, JSON.stringify(o)); } catch (e) {} }
function seenFrac(el) { var r = el.getBoundingClientRect(); if (!r.height) return 0; return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / r.height; }
function winSpot(slot) { var c = slot.querySelector('canvas') || slot, r = c.getBoundingClientRect(); return { x: r.left + r.width * 0.95, y: r.top + r.height * 0.62, w: r.width }; }
function hop(slot, into, done) {
  if (!fly) { fly = el('<div class="cwg-fly" aria-hidden="true"></div>'); flyCv = document.createElement('canvas'); flyCv.width = 34; flyCv.height = 60; fly.appendChild(flyCv); root.appendChild(fly); }
  var m = man.getBoundingClientRect(), from = { x: m.left + m.width / 2, y: m.top + m.height / 2 }, t0 = performance.now(), D = 650;
  var fc = flyCv.getContext('2d'); fc.imageSmoothingEnabled = false; fc.clearRect(0, 0, 34, 60); fc.drawImage(CWART.person(G.who || 'leo', 0, 0, 0), 2, 2);
  if (into) { away = slot; man.classList.add('away'); man.disabled = true; close(); pop.hidden = true; }
  fly.style.display = 'block';
  (function step(now) {
    var k = Math.min(1, (now - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, w = winSpot(slot), a = into ? from : w, b = into ? w : from;
    var x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e - Math.sin(Math.PI * e) * 70;           // a little arc
    var grow = into ? 1 - 0.45 * e : 0.55 + 0.45 * e, fade = into ? (k > .75 ? 1 - (k - .75) / .25 : 1) : (k < .25 ? k / .25 : 1);
    fly.style.transform = 'translate(' + Math.round(x - 25) + 'px,' + Math.round(y - 45) + 'px) scale(' + grow.toFixed(3) + ')';
    fly.style.opacity = fade.toFixed(3);
    if (k < 1) requestAnimationFrame(step);
    else { fly.style.display = 'none'; if (into && done) done(); }
  })(t0);
}
/* Never two of him at once (Bethany, 3 Nov 2026): the window's thumbnail has no Leonardo. When the student presses
   play, he hops off the lift into the window and walks in; when the window scrolls away (or the tab changes),
   he leaves the window and is back on his plank. */
function leave(sl) { away = sl; man.classList.add('away'); man.disabled = true; close(); pop.hidden = true; }
function comeBack() { var w = away && away._win; away = null; man.classList.remove('away'); man.disabled = false; if (w && w.guideLeave) w.guideLeave(); }
function enterWindow(sl, walk) {
  if (away && away !== sl) comeBack();
  var quiet = compact || reduce || document.body.classList.contains('pq-clean') || G.hop === false || !root;
  if (quiet || !root) { if (root) leave(sl); walk(); return; }
  hop(sl, true, walk);
}
function checkHop() {
  var clean = document.body.classList.contains('pq-clean');
  if (away) { if (!away.offsetParent || clean || seenFrac(away) < 0.15) comeBack(); return; }
  if (clean) return;
  /* back to a window he was already in: he slips off the lift and is in the window again */
  [].slice.call(document.querySelectorAll('.cw-slot[data-win]')).some(function (sl) {
    var w = sl._win; if (!w || !w.wanted || w.guideIn || !sl.offsetParent || seenFrac(sl) < 0.3) return false;
    leave(sl); w.guideBack(); return true;
  });
}

function init(data) {
  if (!data || !window.CWART) return; G = data;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  build(); layout(); lastY = scrollY; lastT = performance.now(); onScroll(); shown = prog;
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', layout);
  if (window.OAOFrame) { var wasT = false; OAOFrame.on(function () { if (tallF() !== wasT) { wasT = tallF(); layout(); } if (tallF()) { onScroll(); place(); } }); }
  var sw = window.switchTab; if (typeof sw === 'function') window.switchTab = function () { var r = sw.apply(this, arguments); close(); setTimeout(function () { onScroll(); layout(); }, 50); return r; };
  drawMan(); requestAnimationFrame(tick);
}
return { init: init, enterWindow: enterWindow };
})();
