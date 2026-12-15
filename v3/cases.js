/* Cases: the five case studies ride a wheel at the foot of the screen.
   Scroll turns the wheel; the card on top is the one named above it.
   Further down the cards leave the wheel and line up as an index.
   A click on a side card turns the wheel to it; a click on the top card
   (or on any card once they are lined up) opens the case. */
(function () {
  var sec = document.querySelector(".cases");
  if (!sec || typeof STORIES === "undefined") return;
  var ring = sec.querySelector(".cases-ring"), stage = sec.querySelector(".cases-stage");
  var cIdx = sec.querySelector(".cases-i"), cClient = sec.querySelector(".cases-client"),
      cTitle = sec.querySelector(".cases-title"), cMeta = sec.querySelector(".cases-meta"),
      info = sec.querySelector(".cases-info");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the strongest first; anything not named here follows in data order
  var ORDER = ["nancy", "gsc", "coastal", "gut1", "sky18"];
  var LIST = STORIES.slice().sort(function (a, b) {
    var ia = ORDER.indexOf(a.id), ib = ORDER.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  var N = LIST.length;
  var big = sec.querySelector(".cases-big"), head = sec.querySelector(".cases-head");
  function num(i) { return (i < 9 ? "0" : "") + (i + 1); }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function range(v, a, b) { return clamp((v - a) / (b - a), 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function io(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out(t) { return 1 - Math.pow(1 - t, 4); }

  var cards = LIST.map(function (s, i) {
    var a = document.createElement("a");
    a.className = "case-card";
    a.href = "case.html?story=" + s.id;
    a.innerHTML = '<span class="cc-in"><img src="assets/full/' + s.cover.image + '.webp" alt="" loading="lazy" decoding="async">' +
      '<span class="cc-cap"><span class="cc-n mono">' + num(i) + '</span><span class="cc-name">' + s.client + '</span></span></span>';
    a.setAttribute("aria-label", s.client + ", " + s.title);
    ring.appendChild(a);
    return { el: a, inner: a.firstChild, hx: 0, hy: 0, tx: 0, ty: 0 };
  });

  var W, H, cw, R, step, mobile;
  function size() {
    W = innerWidth; H = innerHeight; mobile = W < 760;
    cw = mobile ? Math.min(W * .44, H * .26) : Math.min(W * .17, H * .3);
    R = mobile ? W * 1.25 : Math.max(W * .9, 900);
    step = 2 * Math.asin(Math.min(1, cw * 1.16 / (2 * R)));   // neighbours keep a little air
    sec.style.setProperty("--cw", cw.toFixed(1) + "px");
  }

  // scroll phases: the wheel turns from P0 to P1, the cards line up from PL0 to PL1
  var P0 = .24, P1 = .7, PL0 = .74, PL1 = .92;
  function topAt(p) { return io(range(p, P0, P1)) * (N - 1); }

  var shown = -1, swapT = 0;
  function show(i) {
    if (i === shown) return;
    shown = i;
    var s = LIST[i];
    info.classList.add("is-swap");
    // a short blur crossfade so the old and new names read as one change
    clearTimeout(swapT);
    swapT = setTimeout(function () {
      cIdx.textContent = num(i);
      cClient.textContent = s.client;
      cTitle.textContent = s.title;
      cMeta.textContent = s.disciplines.join(" / ") + "  ·  " + s.year;
      info.classList.remove("is-swap");
    }, still ? 0 : 140);
    cards.forEach(function (c, k) { c.el.classList.toggle("is-top", k === i); });
  }

  var raf = 0, lineP = 0;
  function frame() {
    raf = 0;
    var r = sec.getBoundingClientRect();
    if (r.bottom < 0 || r.top > H) return;
    var p = clamp(-r.top / (r.height - H), 0, 1);
    // the title holds the screen, then shrinks up and away as the wheel rises
    var gone = still ? 1 : io(range(p, .04, .16));
    big.style.transform = "translate3d(0," + (-50 - gone * 95).toFixed(1) + "%,0) scale(" + (1 - gone * .55).toFixed(3) + ")";
    big.style.opacity = (1 - range(gone, .35, 1)).toFixed(3);
    big.style.filter = "blur(" + (range(gone, .3, 1) * 10).toFixed(1) + "px)";
    head.style.opacity = (still ? 1 : range(p, .13, .2)).toFixed(3);
    var rise = still ? 1 : out(range(p, .1, .22));
    var top = still ? 0 : topAt(p);
    var line = still ? 0 : io(range(p, PL0, PL1));
    lineP = line;
    show(line > .5 && shown >= 0 ? shown : Math.round(top));
    stage.classList.toggle("is-line", line > .5);

    var gap = mobile ? cw * .1 : cw * .16, rs = mobile ? .6 : .78;
    var rowW = N * cw * rs + (N - 1) * gap;
    var cx = W / 2, cy = H * (mobile ? .8 : .74) + R;   // wheel centre, far below the screen
    for (var i = 0; i < N; i++) {
      var c = cards[i];
      var ang = (i - top) * step;
      // wheel pose; the cards rise in one after another
      var lift = (1 - out(clamp(rise * 1.6 - i * .12, 0, 1))) * H * .7;
      var wx = cx + R * Math.sin(ang) - W / 2, wy = cy - R * Math.cos(ang) - H / 2 + lift;
      var onTop = Math.max(0, 1 - Math.abs(i - top));
      var ws = 1 + onTop * .1;
      // line pose: one row across the middle
      var lx = -rowW / 2 + cw * rs / 2 + i * (cw * rs + gap), ly = H * .08;
      if (mobile) {   // phones: three over two
        var row = i < 3 ? 0 : 1, inRow = row ? 2 : 3, col = row ? i - 3 : i, rw = inRow * cw * rs + (inRow - 1) * gap;
        lx = -rw / 2 + cw * rs / 2 + col * (cw * rs + gap); ly = H * .06 + (row - .5) * (cw * 1.32 * rs + gap);
      }
      var t = io(clamp(line * 1.5 - i * .1, 0, 1));
      var x = lerp(wx, lx, t), y = lerp(wy, ly, t), rot = lerp(ang * 180 / Math.PI, 0, t), sc = lerp(ws, rs, t);
      // the pointer tilts the card under it; it eases toward the pointer so it never snaps
      c.hx += (c.tx - c.hx) * .14; c.hy += (c.ty - c.hy) * .14;
      c.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + rot.toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
      c.inner.style.transform = "rotateX(" + (-c.hy * 9).toFixed(2) + "deg) rotateY(" + (c.hx * 11).toFixed(2) + "deg)";
      c.el.style.opacity = (lerp(.42 + onTop * .58, 1, t) * clamp(rise * 3 - i * .3, 0, 1)).toFixed(3);
      c.el.style.zIndex = String(10 + Math.round(onTop * 10));
      if (Math.abs(c.tx - c.hx) > .002 || Math.abs(c.ty - c.hy) > .002) tick();
    }
  }
  function tick() { if (!raf) raf = requestAnimationFrame(frame); }

  // a side card on the wheel turns the wheel to itself instead of opening
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  cards.forEach(function (c, i) {
    c.el.addEventListener("click", function (e) {
      if (still || lineP > .5 || i === shown) return;
      e.preventDefault();
      var lo = P0, hi = P1;   // invert topAt: the scroll that puts card i on top
      for (var k = 0; k < 24; k++) { var m = (lo + hi) / 2; if (topAt(m) < i) lo = m; else hi = m; }
      var y = sec.offsetTop + lo * (sec.offsetHeight - H);
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 });
      else scrollTo({ top: y, behavior: "smooth" });
    });
    if (fine) {
      c.el.addEventListener("pointermove", function (e) {
        var b = c.el.getBoundingClientRect();
        c.tx = (e.clientX - b.left) / b.width - .5; c.ty = (e.clientY - b.top) / b.height - .5; tick();
      });
      c.el.addEventListener("pointerleave", function () { c.tx = 0; c.ty = 0; tick(); });
    }
  });

  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", function () { size(); tick(); });
  size(); tick();
})();
