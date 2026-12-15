/* The rider: two looks of one figure. A paint-like brush uncovers the
   second look under the pointer and, on any device, along a path that the
   scroll draws down the figure. Each blob shrinks and fades. */
(function () {
  var sec = document.querySelector(".rider");
  if (!sec) return;
  var fig = sec.querySelector(".rider-fig");
  var cv = sec.querySelector(".rider-cv");
  var ctx = cv.getContext("2d");
  var mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  var buf = document.createElement("canvas"), bctx = buf.getContext("2d");
  var front = new Image(), back = new Image(), ready = 0;
  front.onload = back.onload = function () { if (++ready === 2) { cv.classList.add("on"); draw(); } };
  front.src = fig.getAttribute("data-front");
  back.src = fig.getAttribute("data-back");

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, LIFE = 1100, stamps = [], last = null, ptr = null, running = false;

  function resize() {
    var r = fig.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = mask.width = buf.width = Math.round(W * d);
    cv.height = mask.height = buf.height = Math.round(H * d);
    draw();
  }

  function stamp(x, y, now) {
    var base = Math.max(W, 240) * .13, lobes = [], n = 3 + (Math.random() * 3 | 0);
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.283, dd = Math.random() * base * .45;
      lobes.push({ dx: Math.cos(a) * dd, dy: Math.sin(a) * dd, r: base * (.45 + Math.random() * .55) });
    }
    stamps.push({ x: x, y: y, t: now, lobes: lobes });
  }
  function strokeTo(x, y, now) {   // fill the gap so a fast move still leaves one stroke
    if (last) {
      var dist = Math.hypot(x - last.x, y - last.y), step = Math.max(W, 240) * .05;
      var n = Math.min(40, Math.floor(dist / step));
      for (var i = 1; i <= n; i++) stamp(last.x + (x - last.x) * i / n, last.y + (y - last.y) * i / n, now);
    }
    stamp(x, y, now);
    last = { x: x, y: y };
    wake();
  }
  function fromClient(cx, cy) {
    var r = fig.getBoundingClientRect();
    strokeTo(cx - r.left, cy - r.top, performance.now());
  }

  sec.addEventListener("pointermove", function (e) { ptr = { x: e.clientX, y: e.clientY }; fromClient(e.clientX, e.clientY); });
  sec.addEventListener("pointerleave", function () { ptr = null; last = null; });

  // the scroll draws too: under a still pointer, or along a slow S down the figure
  var lastP = -1;
  window.addEventListener("scroll", function () {
    var r = sec.getBoundingClientRect(), vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    if (ptr) { fromClient(ptr.x, ptr.y); return; }
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    if (Math.abs(p - lastP) < .004) return;
    lastP = p;
    var y = (.12 + p * .8) * H, x = W * (.5 + Math.sin(p * 9) * .22);
    strokeTo(x, y, performance.now());
  }, { passive: true });

  function draw() {
    if (ready < 2) return;
    var now = performance.now(), d = cv.width / Math.max(1, W);
    stamps = stamps.filter(function (s) { return now - s.t < LIFE; });
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.clearRect(0, 0, mask.width, mask.height);
    mctx.setTransform(d, 0, 0, d, 0, 0);
    for (var i = 0; i < stamps.length; i++) {
      var s = stamps[i], k = 1 - (now - s.t) / LIFE, e = k * k * (3 - 2 * k);
      for (var j = 0; j < s.lobes.length; j++) {
        var L = s.lobes[j], rr = L.r * (.35 + .65 * e), x = s.x + L.dx, y = s.y + L.dy;
        var g = mctx.createRadialGradient(x, y, 0, x, y, rr);
        g.addColorStop(0, "rgba(0,0,0," + e + ")");
        g.addColorStop(.6, "rgba(0,0,0," + (e * .85) + ")");
        g.addColorStop(1, "rgba(0,0,0,0)");
        mctx.fillStyle = g;
        mctx.beginPath(); mctx.arc(x, y, rr, 0, 6.283); mctx.fill();
      }
    }
    bctx.globalCompositeOperation = "copy";
    bctx.drawImage(back, 0, 0, buf.width, buf.height);
    bctx.globalCompositeOperation = "destination-in";
    bctx.drawImage(mask, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    // where the second look shows, the first one gives way
    ctx.drawImage(front, 0, 0, cv.width, cv.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(buf, 0, 0);
    if (stamps.length) requestAnimationFrame(draw); else running = false;
  }
  function wake() { if (!running && !reduce) { running = true; requestAnimationFrame(draw); } }

  resize();
  window.addEventListener("resize", resize);
})();
