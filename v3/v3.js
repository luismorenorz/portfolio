/* Luis Moreno, v3 motion.
   No framework. Sticky sections give the pinning; one rAF loop reads the
   scroll and drives everything. Lenis only smooths the wheel, and the page
   reads in order without any of this. */
(function () {
  "use strict";

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var fine = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  var root = document.documentElement;
  var body = document.body;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function range(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  var ease = {
    out3: function (t) { return 1 - Math.pow(1 - t, 3); },
    out4: function (t) { return 1 - Math.pow(1 - t, 4); },
    io2: function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  };
  /* a strip of n pictures: it holds on each one, then slides to the next.
     Returns how far along the strip it is, as a fraction of its width. */
  function hold(p, n) {
    var x = clamp(p, 0, 1) * (n - 1), i = Math.min(n - 2, Math.floor(x));
    return (i + ease.io2(range(x - i, .28, .72))) / n;
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  var W = window.innerWidth, H = window.innerHeight, mobile = W < 761;

  /* the pointer, eased, so whatever follows it glides */
  var ptr = { x: W / 2, y: H / 2, sx: 0, sy: 0, seen: false };
  if (fine) window.addEventListener("pointermove", function (ev) {
    ptr.x = ev.clientX; ptr.y = ev.clientY; ptr.seen = true;
  }, { passive: true });

  var lenis = null;
  if (window.Lenis && !reduce) lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
  window.__lenis = lenis;   // cases.js scrolls to a card through it

  /* ---------------------------------------------------------- elements */
  var bar = $(".bar");
  var heroTrack = $(".hero-track");
  var hero = $(".hero", heroTrack);
  var heroImgs = $$(".hero-bg, .hero-seq", hero);
  var heroDark = $(".hero-dark", hero);
  var heroIdx = $(".hero-idx-n", hero);
  var heroRoles = $$(".hero-roles li", hero);
  var rider = $(".rider");
  var seqCv = $(".hero-seq", hero);
  var heroName = $(".hero-name", hero);
  var hnW = $$(".hn-w", heroName);
  var heroUi = $(".hero-ui", hero);
  var heroEnd = $(".hero-end", hero);
  var fallback = $(".burn-fallback", hero);

  var say = $(".say");
  var sayText = $(".say-text", say);

  var work = $(".work");
  var mask = $(".mask", work);
  var maskG = $(".mask-g", mask);
  var maskT = $(".mask-g .mask-t", mask);
  var probe = $(".mask-probe", mask);
  var maskStem = $(".mask-stem", mask);
  var maskPre = $(".mask-pre", mask);
  var maskPost = $(".mask-post", mask);
  var maskBack = $(".mask-back", work);
  var workIn = $(".work-in", work);
  var wall = $(".wall", work);
  var wins = $$(".win", wall);
  var pick = $(".pick");
  var pickWins = $$(".pk-win", pick).map(function (w) { return { el: w, strip: $(".pk-strip", w) }; });

  var about = $(".about");
  var aboutWord = $(".about-word", about);
  var aboutFrame = $(".about-win .win-frame", about);
  var floats = $$(".float", about).map(function (f) {
    var strip = $(".float-strip", f);
    return { el: f, strip: strip, n: strip ? strip.children.length : 0 };
  });

  var brands = $(".brands");
  var exp = $(".exp");
  var end = $(".end");
  var mark = $(".mark", end);

  /* ------------------------------------------------------ text splitting
     Words become spans; an <em> stays an <em> around each of its words. */
  function splitWords(host, cls, keep) {
    var out = [];
    Array.prototype.slice.call(host.childNodes).forEach(function (n) {
      var frag = document.createDocumentFragment();
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          var s = el("span", cls);
          s.textContent = part;
          frag.appendChild(s);
          out.push(s);
        });
        host.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.tagName !== "EM") {
        if (keep) keep.push({ el: n, at: out.length });   // a window: it stays where it is
      } else if (n.nodeType === 1) {
        var words = n.textContent.split(/\s+/).filter(Boolean);
        words.forEach(function (wd, i) {
          var s = el("span", cls);
          var inner = document.createElement(n.tagName);
          inner.textContent = wd;
          s.appendChild(inner);
          frag.appendChild(s);
          out.push(s);
          if (i < words.length - 1) frag.appendChild(document.createTextNode(" "));
        });
        host.replaceChild(frag, n);
      }
    });
    return out;
  }

  /* Headings that rise line by line: find the rendered lines, wrap each. */
  var lineEls = $$(".lines");
  function splitLines(host) {
    if (host._html == null) host._html = host.innerHTML; else host.innerHTML = host._html;
    var words = splitWords(host, "w");
    var lines = [], top = null, row = null;
    words.forEach(function (w) {
      var t = w.offsetTop;
      if (top === null || Math.abs(t - top) > w.offsetHeight * .5) { row = []; lines.push(row); top = t; }
      row.push(w);
    });
    host.textContent = "";
    lines.forEach(function (ws, i) {
      var ln = el("span", "ln"), inner = el("span", "ln-in");
      inner.style.setProperty("--i", i);
      ws.forEach(function (w, k) {
        if (k) inner.appendChild(document.createTextNode(" "));
        inner.appendChild(w);
      });
      ln.appendChild(inner);
      host.appendChild(ln);
    });
  }

  /* the statement: every word is inked separately, and each window knows
     which word it follows so it can open when the reading gets there */
  var sayWins = [];
  var sayWords = splitWords(sayText, "sw", sayWins);
  var sayState = sayWords.map(function () { return -1; });
  var sayRed = sayWords.map(function (w) { return !!w.querySelector("em"); });   // the emphasis ends red
  sayWins.forEach(function (w) { w.strip = $(".tick-strip", w.el); w.last = -1; });

  /* the stats: each digit is a reel that spins through 0-9 and lands on its
     value, the units fastest, like an old counter. The numeral is an outline;
     a solid copy rises through it behind a wavy edge, like liquid filling it. */
  var nums = $$(".num", brands).map(function (n) {
    var t = n.textContent, reels = [], digits = t.replace(/\D/g, "").length;
    n.textContent = "";
    n.setAttribute("aria-label", t);
    var o = el("span", "num-o"), f = el("span", "num-f");
    o.setAttribute("aria-hidden", "true"); f.setAttribute("aria-hidden", "true");
    [o, f].forEach(function (layer, li) {
      var di = 0;
      t.split("").forEach(function (ch) {
        if (!/\d/.test(ch)) { var x = el("span", "num-x"); x.textContent = ch; layer.appendChild(x); return; }
        var v = +ch, laps = 1 + (digits - 1 - di);   // units spin the most laps
        var win = el("span", "num-r"), strip = el("span", "num-s"), seq = "";
        for (var k = 0; k <= laps * 10 + v; k++) seq += (k % 10) + "\n";
        strip.textContent = seq;
        win.appendChild(strip); layer.appendChild(win);
        if (li === 0) reels.push({ strips: [strip], steps: laps * 10 + v }); else reels[di].strips.push(strip);
        di++;
      });
    });
    n.appendChild(o); n.appendChild(f);
    return { host: n, fill: f, reels: reels, last: -1, seed: Math.random() * 6 };
  });
  // the fill's top edge: a soft wave that rolls as it rises, flat when empty or full
  function waveClip(k, ph) {
    var top = (1 - k) * 112 - 6, amp = 7 * Math.sin(Math.PI * Math.min(1, k * 1.15)), pts = [];
    for (var x = 0; x <= 100; x += 5) {
      var y = top + amp * (Math.sin(x / 100 * Math.PI * 2.4 + ph) * .7 + Math.sin(x / 100 * Math.PI * 5.3 - ph * 1.6) * .3);
      pts.push((x * 1.1 - 5).toFixed(1) + "% " + y.toFixed(2) + "%");
    }
    return "polygon(" + pts.join(",") + ",105% 110%,-5% 110%)";
  }

  /* the brands: they light up as they are read, and the one under the
     pointer opens a window beside its name */
  var blist = $(".blist", brands);
  var bs = $$(".b", blist), bOn = reduce ? bs.length : 0;
  if (reduce) bs.forEach(function (b) { b.classList.add("on"); });
  function openBrand(b) {
    var win = $(".b-win", b);
    if (!win) {
      win = el("span", "b-win");
      var im = new Image();
      im.alt = "";
      im.src = b.getAttribute("data-img");
      win.appendChild(im);
      b.appendChild(win);
      void win.offsetWidth;   // so the first opening animates too
    }
    b.classList.add("is-open");
  }
  function closeBrand(b) { b.classList.toggle("is-open", false); }

  /* the wordmark: one span per letter, each with its own width */
  var markLetters = [];
  (function () {
    var t = mark.textContent;
    mark.textContent = "";
    Array.prototype.forEach.call(t, function (c) {
      var s = el("span");
      s.textContent = c;
      mark.appendChild(s);
      markLetters.push({ el: s, w: 88, last: 88 });
    });
  })();

  /* ---------------------------------------------------------------- burn */
  var burn = null;
  try { burn = window.createBurn ? window.createBurn($(".burn-tint", hero), $(".burn-core", hero)) : null; } catch (err) { burn = null; }
  if (!burn) root.classList.add("no-webgl");
  var glow = null;
  try { glow = window.createGlow ? window.createGlow($(".end-glow", end)) : null; } catch (err2) { glow = null; }

  /* -------------------------------------------------------------- layout */
  /* The name goes either side of his face in the last frame: the ears sit at
     about x 850 and 1090, y 520 of the 1920 frame (the phone set is a crop of
     it from x 656, scaled 1.579), mapped through object-fit: cover. */
  function placeName() {
    var cw = seqCv.clientWidth, ch = seqCv.clientHeight;
    var iw = mobile ? 960 : 1920, ih = mobile ? 1705 : 1080;
    var k = mobile ? 1.579 : 1, o = mobile ? 656 : 0;
    var sc = Math.max(cw / iw, ch / ih), ox = (cw - iw * sc) / 2, oy = (ch - ih * sc) / 2;
    var gap = Math.max(12, cw * .012);
    hero.style.setProperty("--xl", (ox + (820 - o) * k * sc - gap).toFixed(1) + "px");
    hero.style.setProperty("--xr", (ox + (1120 - o) * k * sc + gap).toFixed(1) + "px");
    hero.style.setProperty("--y", (oy + 520 * k * sc).toFixed(1) + "px");
  }

  /* ------------------------------------------------------ hero sequence
     121 stills of one camera move, drawn on a canvas by scroll. Every 8th
     frame loads first, then the gaps fill, so a fast scroll always has a
     picture: the nearest loaded frame stands in. */
  var SEQ_N = 121, seqSet = matchMedia("(max-width: 760px)").matches ? "m" : "d";
  // the preloader waits for every frame, so the scroll never lands on a gap
  var seqDone = 0, seqAllDone, seqAll = new Promise(function (r) { seqAllDone = r; });
  var seqFr = new Array(SEQ_N), seqCtx = seqCv.getContext("2d"), seqDrawn = -1;
  (function () {
    var order = [], seen = {}, k = 0;
    [8, 4, 2, 1].forEach(function (st) { for (var i = 0; i < SEQ_N; i += st) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    if (!seen[SEQ_N - 1]) order.push(SEQ_N - 1);
    function next() {
      if (k >= order.length) return;
      var i = order[k++], im = new Image();
      im.onload = function () { seqFr[i] = im; seqDrawn = -1; done(); next(); };
      im.onerror = function () { done(); next(); };
      im.src = "assets/hero-seq/" + seqSet + "/" + ("00" + i).slice(-3) + ".webp";
    }
    function done() { if (++seqDone >= SEQ_N) seqAllDone(); }
    for (var c = 0; c < 8; c++) next();
  })();
  function seqSize() {
    var d = Math.min(2, window.devicePixelRatio || 1);
    seqCv.width = Math.round(seqCv.clientWidth * d);
    seqCv.height = Math.round(seqCv.clientHeight * d);
    seqDrawn = -1;
  }
  function seqDraw(i) {
    var k = -1;
    for (var d = 0; d < SEQ_N; d++) {
      if (seqFr[i - d]) { k = i - d; break; }
      if (seqFr[i + d]) { k = i + d; break; }
    }
    if (k < 0 || k === seqDrawn) return;
    var im = seqFr[k], cw = seqCv.width, ch = seqCv.height;
    var s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
    var w = im.naturalWidth * s, h = im.naturalHeight * s;
    seqCtx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    seqDrawn = k;
  }

  /* The wall is a flat list in the markup. Here it is dealt into columns,
     three on a desk and two on a phone, so each column can drift alone. */
  var cols = [], colN = 0;
  var DRIFT3 = [.05, -.1, .02], DRIFT2 = [.04, -.07];
  function buildWall() {
    var n = mobile ? 2 : 3;
    if (n === colN) return;
    colN = n;
    cols = [];
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) { var c = el("div", "wall-col"); cols.push(c); frag.appendChild(c); }
    wins.forEach(function (w, k) { cols[k % n].appendChild(w); });
    wall.textContent = "";
    wall.appendChild(frag);
    wall.classList.add("is-built");
  }

  /* every window on the page: the frame, the picture inside it */
  var frames = $$(".win-frame").map(function (f) {
    var m = $(".win-media", f);
    return { frame: f, media: m, long: !!(f.closest(".win") && f.closest(".win").hasAttribute("data-long")), extra: 0 };
  });

  /* The cut-out word. Its size, where it sits, and the point inside the
     stem of the k that the page flies through. */
  var MK = { len: 0, fs: 0, ox: 0, oy: 0, smax: 1 };
  var HOLD = .86;   // how much of the scroll the wall sits out while the word opens
  function measureMask() {
    if (reduce) { work.style.paddingBottom = ""; return; }
    var fs = mobile ? W * .35 : Math.min(W * .3, H * .62);
    var by = H / 2 + fs * .27;   // the baseline
    [maskT, probe].forEach(function (t) {
      t.style.fontSize = fs.toFixed(1) + "px";
      t.setAttribute("x", (W / 2).toFixed(1));
      t.setAttribute("y", by.toFixed(1));
    });
    var ext = null, box = null;
    try { ext = probe.getExtentOfChar(3); box = probe.getBBox(); } catch (err) { ext = null; }
    var left = box && box.width ? box.x : W / 2 - fs;
    var right = box && box.width ? box.x + box.width : W / 2 + fs;
    MK.fs = fs;
    // the k's stem, measured from the face: .06em to .258em wide, .725em tall
    var kx = ext && ext.width ? ext.x : right - fs * .62;
    MK.ox = kx + fs * .159;
    MK.oy = by - fs * .36;
    // the same stem as a plain rectangle, a hair inside the glyph: if a
    // browser gives up on the letters at full zoom, the opening is still there
    maskStem.setAttribute("x", (kx + fs * .068).toFixed(2));
    maskStem.setAttribute("y", (by - fs * .715).toFixed(2));
    maskStem.setAttribute("width", (fs * .182).toFixed(2));
    maskStem.setAttribute("height", (fs * .705).toFixed(2));
    // enough for the stem, centred, to cover the screen
    MK.smax = 1.2 * Math.max(W / (fs * .182), H / (fs * .705));
    MK.len = (mobile ? 1.5 : 1.9) * H;
    // "the" above the w, "I'm creating" under the k
    maskPre.style.transform = "translate3d(" + (left + fs * .02).toFixed(1) + "px," + (by - fs * .6 - maskPre.offsetHeight).toFixed(1) + "px,0)";
    maskPost.style.transform = "translate3d(" + (right - maskPost.offsetWidth - fs * .02).toFixed(1) + "px," + (by + fs * .1).toFixed(1) + "px,0)";
    work.style.paddingBottom = (MK.len * HOLD).toFixed(0) + "px";
  }

  var lastW = 0;
  function measure() {
    W = window.innerWidth;
    H = window.innerHeight;
    mobile = W < 761;
    buildWall();
    seqSize();
    placeName();
    measureMask();
    frames.forEach(function (f) {
      var fh = f.frame.offsetHeight;
      f.extra = f.long ? clamp(f.media.offsetHeight - fh, 0, fh * 4) : 0;
    });
    if (W !== lastW) {            // line breaks only move when the width does
      lastW = W;
      lineEls.forEach(splitLines);
    }
    if (burn) burn.resize();
    if (glow) glow.resize();
  }
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lastW = 0; measure(); });
  frames.forEach(function (f) {
    if (f.long && f.media.tagName === "IMG" && !f.media.complete) f.media.addEventListener("load", measure, { once: true });
  });

  /* ====================================================== 0. the preloader
     The counter runs to 100 while the hero photo decodes; then the five
     columns lift, middle first, and the name rises behind them. */
  var intro = reduce ? 1 : 0, lastIntro = -1;
  function nameIn() {
    var t0 = performance.now();
    (function step(now) {
      intro = clamp((now - t0) / 1300, 0, 1);
      if (intro < 1) requestAnimationFrame(step);
    })(t0);
  }
  function arrive() {
    var name = { "#work": "work", "#types": "types", "#about": "about", "#brands": "brands", "#experience": "experience", "#contact": "contact" }[location.hash];
    if (name) setTimeout(function () { go(name); }, 80);
  }
  (function preload() {
    var pre = $("#pre"), count = $("#count");
    if (reduce) { if (pre) pre.remove(); arrive(); return; }
    body.classList.add("is-loading");
    if (lenis) lenis.stop();
    window.scrollTo(0, 0);

    var ready = false;
    var decoded = Promise.all(heroImgs.map(function (im) {
      return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
    }));
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([decoded, fonts, seqAll]).then(function () { ready = true; });
    setTimeout(function () { ready = true; }, 9000);   // shortcut: on a very slow line it opens anyway; frames keep filling in

    var start = performance.now(), shown = 0, MIN = /[?&]slow\b/.test(location.search) ? 4000 : 1150;
    (function tick(now) {
      var t = clamp((now - start) / MIN, 0, 1);
      var target = Math.min(ready ? 100 : 86, ease.out3(t) * 100);
      shown += (target - shown) * .2;
      if (target - shown < .6) shown = target;
      count.textContent = Math.round(shown);
      if (ready && t >= 1 && shown >= 99.5) { count.textContent = "100"; open(); return; }
      requestAnimationFrame(tick);
    })(start);

    function open() {
      measure();
      setTimeout(function () {
        pre.classList.add("is-out");
        setTimeout(nameIn, 380);
        setTimeout(function () {
          body.classList.remove("is-loading");
          if (lenis) lenis.start();
          arrive();
        }, 900);
        setTimeout(function () { pre.remove(); }, 1500);
      }, 220);
    }
  })();

  /* ================================================================ loop */
  var maskLive = null, tone = "", lastY = window.scrollY, vs = 0, barAway = false;

  function frame(now) {
    if (lenis) lenis.raf(now);
    var time = reduce ? 0 : now / 1000;

    // scroll speed, smoothed: the bar reads its direction
    var sy = window.scrollY;
    vs += (sy - lastY - vs) * .14;
    lastY = sy;

    if (fine && ptr.seen && !reduce) {
      ptr.sx += ((ptr.x / W) * 2 - 1 - ptr.sx) * .06;
      ptr.sy += ((ptr.y / H) * 2 - 1 - ptr.sy) * .06;
    }

    /* ---- 1. hero + burn */
    var hr = heroTrack.getBoundingClientRect();
    var bp = 1, heroP = 1;
    if (hr.bottom > 0) {
      var p = clamp(-hr.top / Math.max(1, hr.height - H), 0, 1);
      heroP = p;
      /* 0-.04  out of a close-up of the hat (dark grey) to the frame
         .04-.34 the camera move, frames 0-120
         .34-.62 name and roles; each role is one swing 120 > 98 > 120
                 (his eyes start to close at 70 and are open again by 94)
         .62-.87 a slight push and the burn; the black says it ends there */
      var zq = range(p, .62, .87);
      bp = zq * .86;
      var ROLES = heroRoles.length, seg = range(p, .34, .62) * ROLES;
      var swing = p < .34 || p >= .62 ? 0 : (1 - Math.cos((seg % 1) * Math.PI * 2)) / 2;
      seqDraw(p < .34 ? Math.round(range(p, .04, .34) * (SEQ_N - 1)) : Math.round(SEQ_N - 1 - (SEQ_N - 1 - 98) * swing));
      var s = lerp(7, 1, ease.out3(range(p, 0, .04))) * (1 + .06 * zq);
      heroDark.style.opacity = (1 - range(p, 0, .03)).toFixed(3);
      var nameIn = ease.out3(range(p, .33, .37));
      heroName.style.opacity = nameIn > 0 ? 1 : 0;
      heroIdx.parentNode.style.opacity = nameIn.toFixed(3);
      var cur = Math.min(ROLES - 1, Math.floor(seg));
      heroIdx.textContent = "0" + (cur + 1);
      for (var rj = 0; rj < ROLES; rj++) {   // each role rises in, then leaves upward for the next
        var rin = rj === 0 ? nameIn : ease.out3(range(seg, rj, rj + .22));
        var rout = rj === ROLES - 1 ? 0 : ease.out3(range(seg, rj + .78, rj + 1));
        heroRoles[rj].style.transform = "translate3d(0," + ((1 - rin) * 110 - rout * 110).toFixed(2) + "%,0)";
      }
      // depth with the pointer: the photo one way, the name behind him the other
      var hx = ptr.sx, hy = ptr.sy;
      for (var i = 0; i < heroImgs.length; i++) {
        heroImgs[i].style.transform = "translate3d(" + (-hx * 10).toFixed(2) + "px," + (-hy * 6).toFixed(2) + "px,0) scale(" + s.toFixed(4) + ")";
      }
      heroName.style.transform = "translate3d(" + (hx * 6).toFixed(2) + "px," + (hy * 4).toFixed(2) + "px,0)";
      for (var c = 0; c < hnW.length; c++) {   // the two words rise, one after the other
        var kc = ease.out4(range(p, .33 + c * .015, .37 + c * .015));
        hnW[c].style.transform = "translate3d(0," + ((1 - kc) * 114).toFixed(2) + "%,0)";
      }
      heroUi.style.opacity = (range(intro, .5, 1) * (1 - range(p, .02, .14))).toFixed(3);
      if (burn) burn.render(bp, time, hx);
      else fallback.style.setProperty("--r", (30 + bp * 260).toFixed(1));
      heroEnd.style.opacity = range(p, .8, .86).toFixed(3);   // page black before the next section slides over
    }

    /* ---- 2. the statement inks in */
    var sr = say.getBoundingClientRect();
    if (sr.top < H && sr.bottom > 0) {
      var sp = clamp(-sr.top / Math.max(1, sr.height - H), 0, 1);
      var n = sayWords.length;
      // the first words are already white as the sentence reaches its place
      var f = range((H - sr.top) / H, .5, 1) * 3 + range(sp, .02, .96) * n;   // the last word lands right as the pin lets go
      for (var j = 0; j < n; j++) {
        var q = reduce ? 20 : Math.round(clamp((f - j) / 2, 0, 1) * 20);
        if (q === sayState[j]) continue;
        sayState[j] = q;
        var t = q / 20;
        var to = sayRed[j] ? [255, 46, 23] : [243, 241, 236];   // from the unread grey to red or white
        sayWords[j].style.color = "rgb(" + Math.round(lerp(52, to[0], t)) + "," + Math.round(lerp(51, to[1], t)) + "," + Math.round(lerp(49, to[2], t)) + ")";
      }
      // each window parts like a curtain when the reading reaches it, and
      // its strip of pictures slides past with the scroll
      for (var q2 = 0; q2 < sayWins.length; q2++) {
        var sw = sayWins[q2];
        var ko = reduce ? 1 : ease.out3(clamp((f - sw.at + 1.5) / 3, 0, 1));
        var qo = Math.round(ko * 100);
        if (qo !== sw.last) {
          sw.last = qo;
          sw.el.style.clipPath = ko >= 1 ? "" : "inset(0 " + ((1 - ko) * 50).toFixed(1) + "% round .09em)";
        }
        if (!reduce) {
          var pan = q2 % 2 ? 1 - sp : sp;
          sw.strip.style.transform = "translate3d(" + (-pan * 66.667).toFixed(3) + "%,0,0)";
        }
      }
      if (!reduce) sayText.style.transform = "translate3d(0," + ((.5 - sp) * 5).toFixed(3) + "vh,0)";
    }

    /* ---- 3. the work: fly through the word, then the wall */
    var wr = work.getBoundingClientRect();
    if (wr.top < H && wr.bottom > 0 && !reduce) {
      var sc = clamp(-wr.top, 0, MK.len), mp = MK.len ? sc / MK.len : 1;
      var live = mp < 1;
      if (live !== maskLive) {
        maskLive = live;
        mask.style.visibility = live ? "visible" : "hidden";
        maskBack.style.visibility = live ? "visible" : "hidden";
        workIn.style.pointerEvents = live ? "none" : "";   // nothing is clickable through the red
      }
      if (live) {
        var z = ease.io2(range(mp, .18, 1));
        var zs = (1 + .1 * range(mp, 0, .18)) * Math.exp(z * Math.log(MK.smax));
        // the stem slides to the middle of the screen as it grows
        maskG.setAttribute("transform", "translate(" + lerp(MK.ox, W / 2, z).toFixed(2) + " " + lerp(MK.oy, H / 2, z).toFixed(2) +
          ") scale(" + zs.toFixed(4) + ") translate(" + (-MK.ox).toFixed(2) + " " + (-MK.oy).toFixed(2) + ")");
        var co = (1 - range(mp, .08, .24)).toFixed(3);
        maskPre.style.opacity = co;
        maskPost.style.opacity = co;
        // the red behind the pictures cools to black as the zoom lands
        maskBack.style.opacity = (1 - range(mp, .3, .8)).toFixed(3);
      }
      // the wall waits while the word opens...
      workIn.style.transform = "translate3d(0," + (sc * HOLD).toFixed(1) + "px,0)";
      // ...and its columns drift apart, settling into line as the zoom lands
      var u = H - wr.top - (H + MK.len);
      var drift = colN === 3 ? DRIFT3 : DRIFT2;
      for (var k = 0; k < cols.length; k++) {
        cols[k].style.transform = "translate3d(0," + (u * drift[k]).toFixed(1) + "px,0)";
      }
    }

    /* ---- 3b. the type menu: each row's pictures slide as it crosses the screen */
    if (!reduce && pickWins.length) {
      var pr = pick.getBoundingClientRect();
      if (pr.top < H && pr.bottom > 0) {
        for (var w2 = 0; w2 < pickWins.length; w2++) {
          var kr = pickWins[w2].el.getBoundingClientRect();
          var kp = range((H - kr.top) / (H + kr.height), .08, .92);
          pickWins[w2].strip.style.transform = "translate3d(" + (-(w2 % 2 ? 1 - kp : kp) * 66.667).toFixed(3) + "%,0,0)";
        }
      }
    }

    /* ---- every window: the picture moves slower than its frame */
    if (!reduce) {
      var rects = [];
      for (var a = 0; a < frames.length; a++) rects.push(frames[a].frame.getBoundingClientRect());
      for (var b = 0; b < frames.length; b++) {
        var r = rects[b], fr = frames[b];
        if (r.bottom < -80 || r.top > H + 80) continue;
        if (fr.long) {            // a long email scrolls through its window
          var kl = clamp((H - r.top) / (H + r.height), 0, 1);
          fr.media.style.transform = "translate3d(0," + (-fr.extra * kl).toFixed(1) + "px,0)";
        } else {
          var tp = clamp((r.top + r.height / 2 - H / 2) / (H / 2 + r.height / 2), -1, 1);
          fr.media.style.transform = "translate3d(0," + (-tp * 7.2).toFixed(2) + "%,0)";
        }
      }
    }

    /* ---- 4. about: the word slides behind the window as it opens */
    var ar = about.getBoundingClientRect();
    if (ar.top < H && ar.bottom > 0 && !reduce) {
      var ap = clamp((H - ar.top) / (H + ar.height), 0, 1);
      aboutWord.style.transform = "translate3d(" + lerp(10, -18, ap).toFixed(2) + "vw,0,0)";
      for (var g = 0; g < floats.length; g++) {
        var fl = floats[g];
        fl.el.style.transform = "translate3d(0," + ((.5 - ap) * H * (g ? -.34 : .7)).toFixed(1) + "px,0)";
        if (!fl.strip) continue;
        var gr = fl.el.getBoundingClientRect();
        var gp = range((H - gr.top) / (H + gr.height), .14, .86);
        fl.strip.style.transform = "translate3d(" + (-hold(gp, fl.n) * 100).toFixed(3) + "%,0,0)";
      }
      var fb = aboutFrame.getBoundingClientRect();
      var ko = ease.out3(range((H - fb.top) / H, .06, .72));
      aboutFrame.style.clipPath = ko >= 1 ? "" : "inset(" + lerp(14, 0, ko).toFixed(2) + "% " + lerp(27, 0, ko).toFixed(2) + "%)";
    }

    /* ---- 5. brands: the numerals fill, the names light up as they are read */
    var br = brands.getBoundingClientRect();
    if (br.top < H && br.bottom > 0) {
      if (!reduce) {
        var lr0 = blist.getBoundingClientRect();
        var want0 = Math.round(range((H * .88 - lr0.top) / (lr0.height + H * .3), 0, 1) * bs.length * 1.06);
        want0 = Math.min(bs.length, want0);
        while (bOn < want0) bs[bOn++].classList.add("on");
        while (bOn > want0) bs[--bOn].classList.toggle("on", false);
      }
      for (var d = 0; d < nums.length; d++) {
        var nr = nums[d].host.getBoundingClientRect();
        var kn = reduce ? 1 : ease.out3(range((H - nr.top) / H, .05 + d * .06, .7 + d * .06));
        var qn = Math.round(kn * 200);
        if (qn !== nums[d].last) {
          nums[d].last = qn;
          for (var rr = 0; rr < nums[d].reels.length; rr++) {
            var rl = nums[d].reels[rr], tf = "translate3d(0," + (-kn * rl.steps).toFixed(3) + "em,0)";
            rl.strips[0].style.transform = tf; rl.strips[1].style.transform = tf;
          }
          nums[d].fill.style.clipPath = waveClip(kn, nums[d].seed + kn * 9);
        }
      }
    }

    /* ---- 7. the end: the fire as a glow, and a name whose letters widen
       under the pointer, or in a slow wave when there is none */
    var er = end.getBoundingClientRect();
    if (er.top < H && er.bottom > 0) {
      if (glow) glow.render(.03 + clamp((H - er.top) / H, 0, 1) * .15, time, ptr.sx);   // rises to about a fifth, under the name
      if (!reduce) {
        var mr = mark.getBoundingClientRect();
        var near = fine && ptr.seen && ptr.y > mr.top - H * .3;
        var mids = [];
        for (var e1 = 0; e1 < markLetters.length; e1++) {
          var lr = markLetters[e1].el.getBoundingClientRect();
          mids.push(lr.left + lr.width / 2);
        }
        for (var e2 = 0; e2 < markLetters.length; e2++) {
          var L = markLetters[e2];
          var goal = near
            ? lerp(125, 84, Math.pow(clamp(Math.abs(ptr.x - mids[e2]) / (W * .17), 0, 1), .8))
            : 86 + (Math.sin(time * 1.15 - e2 * .62) * .5 + .5) * 22;
          L.w += (goal - L.w) * .13;
          var qw = Math.round(L.w * 2) / 2;
          if (qw !== L.last) { L.last = qw; L.el.style.fontStretch = qw + "%"; }
        }
      }
    }

    /* ---- the bar takes the colour that reads on what is under it */
    var want = hr.bottom > 30 && heroP > .03 && bp <= .6 ? "ink" : "white";
    if (want !== tone) { tone = want; bar.setAttribute("data-tone", want); }
    // ...and steps aside on the way down, once the hero is behind
    var away = barAway;
    if (sy < H * .9 || vs < -1.2) away = false;
    else if (vs > 1.2) away = true;
    if (away !== barAway) { barAway = away; bar.classList.toggle("is-away", away); }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ------------------------------------------------------------ reveals */
  if (reduce || !window.IntersectionObserver) {
    lineEls.forEach(function (h) { h.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (!r.isIntersecting) return;
        r.target.classList.add("is-in");
        io.unobserve(r.target);
      });
    }, { threshold: .3, rootMargin: "0px 0px -8% 0px" });
    lineEls.forEach(function (h) { io.observe(h); });
  }

  /* the silent previews only play while they are on screen */
  var vids = $$("video.win-media");
  if (window.IntersectionObserver && !reduce) {
    var vio = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (r.isIntersecting) { var pr = r.target.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else r.target.pause();
      });
    }, { threshold: .15 });
    vids.forEach(function (v) { vio.observe(v); });
  }

  /* ------------------------------------------------------------ pointer */
  if (fine) {
    // a window opens beside the brand under the pointer and closes behind it
    blist.addEventListener("pointerover", function (ev) {
      var b = ev.target.closest(".b");
      if (b) openBrand(b);
    });
    blist.addEventListener("pointerout", function (ev) {
      var b = ev.target.closest(".b");
      if (b && !(ev.relatedTarget && b.contains(ev.relatedTarget))) closeBrand(b);
    });

    // an experience row floods from the edge the pointer crossed
    $$(".xp").forEach(function (row) {
      function side(ev) {
        var r = row.getBoundingClientRect();
        row.style.setProperty("--o", ev.clientY - r.top < r.height / 2 ? "0%" : "100%");
      }
      row.addEventListener("pointerenter", side);
      row.addEventListener("pointerleave", side);
    });
  }

  /* --------------------------------------------------------- navigation */
  function targetY(name) {
    if (name === "work") return work.offsetTop + (reduce ? 0 : MK.len + 2);   // past the fly-through
    if (name === "types") return pick.getBoundingClientRect().top + scrollY - H * .12;
    if (name === "about") return about.offsetTop;
    if (name === "brands") return brands.offsetTop;
    if (name === "experience") return exp.offsetTop;
    if (name === "contact") return document.documentElement.scrollHeight - H;
    return 0;
  }
  function go(name) {
    var y = targetY(name);
    if (lenis) lenis.scrollTo(y, { duration: 2 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-go]");
    if (!a || body.classList.contains("is-loading")) return;
    ev.preventDefault();
    go(a.getAttribute("data-go"));
  });
})();
