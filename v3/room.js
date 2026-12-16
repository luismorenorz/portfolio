/* Photo room: the Dra. Nancy and Idunna posts, framed as Instagram shows them, hang on the two
   walls of a corridor; the camera walks in on scroll, then they let go and
   float around one line of text. The copies sit further back, darker and
   blurred, to fill the room. The case studies build their own rooms with createRoom. */
window.createRoom = function (room, posts, href, DUPES) {
  var cam = room.querySelector(".room-cam"), bio = room.querySelector(".room-bio");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // copies step through the posts by 7, so with a post count 7 does not divide, nothing shows more than twice
  var ORIG = posts.length;
  for (var d = 0; d < DUPES; d++) { var o = posts[(d * 7) % ORIG]; posts.push({ key: o.key, acct: o.acct, dup: true }); }

  var ICON = {
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    like: '<path d="M12 20.3s-7.6-4.7-7.6-10.4a4.3 4.3 0 0 1 7.6-2.8 4.3 4.3 0 0 1 7.6 2.8c0 5.7-7.6 10.4-7.6 10.4z"/>',
    comment: '<path d="M20.4 16.6A8.6 8.6 0 1 0 17 19.9l4.1 1.2z"/>',
    share: '<path d="M21.3 3.2 2.9 9.9l7.4 3.4zm0 0-7.5 17.9-3.5-7.8"/>',
    save: '<path d="M18.4 20.8 12 15.4l-6.4 5.4V3.6h12.8z"/>'
  };
  function svg(name, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true" class="rc-i ' + (cls || "") + '">' + ICON[name] + "</svg>"; }

  // seeded random so the field is the same on every visit
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function range(v, a, b) { return clamp((v - a) / (b - a)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var N = posts.length, COLS = 7, ROWS = Math.ceil(N / COLS), cards = [];
  // shuffle once (seeded) so copies and originals mix across the field
  var order = posts.map(function (_, i) { return i; }).sort(function () { return rnd() - .5; });
  for (var i = 0; i < N; i++) {
    var p = posts[order[i]];
    var el = document.createElement(href ? "a" : "div");
    el.className = "room-card" + (p.dup ? " is-dup" : "");
    if (href) el.href = href;
    if (p.dup) { el.tabIndex = -1; el.setAttribute("aria-hidden", "true"); }
    el.innerHTML = '<div class="rc-in"><div class="rc-head"><img class="rc-av" src="assets/thumb/' + p.acct.avatar + '.webp" alt="" width="32" height="32"><span>' + p.acct.handle + "</span>" + svg("more", "rc-more") +
      '</div><div class="rc-media"><img src="assets/thumb/' + p.key + '.webp" alt="" loading="lazy" decoding="async"></div><div class="rc-act">' +
      svg("like") + svg("comment") + svg("share") + svg("save", "rc-save") + "</div></div>";
    cam.appendChild(el);
    var c = i % COLS, r = Math.floor(i / COLS);
    cards.push({ el: el, fx: (c + .2 + rnd() * .6) / COLS - .5, fy: (r + .2 + rnd() * .6) / ROWS - .5,
      fz: p.dup ? -700 - rnd() * 700 : -rnd() * 650 + 80, d: rnd() });
  }

  var raf = 0, mx = 0, my = 0, tx = 0, ty = 0, W, H, cw, S;
  var CARD = 300;   // the post is laid out at 300px and scaled, so the interface keeps its proportions
  function size() {
    W = innerWidth; H = innerHeight;
    cw = Math.max(92, Math.min(170, W * .1));
    S = cw / CARD;
  }

  function frame() {
    raf = 0;
    var r = room.getBoundingClientRect();
    if (r.bottom < 0 || r.top > H) return;
    var p = clamp(-r.top / (r.height - H));
    var walk = still ? 1 : ease(range(p, 0, .4));          // camera walks down the corridor
    var free = still ? 1 : range(p, .36, .74);              // posts leave the walls
    tx += (mx - tx) * .06; ty += (my - ty) * .06;
    var ch = cw * 1.6, deep = Math.ceil(N / 6) * cw * 1.5;
    cam.style.transform = "translate3d(0,0," + (lerp(0, deep * .62, walk) * (1 - ease(free))).toFixed(1) + "px) rotateY(" + (tx * 14 * ease(free)).toFixed(2) + "deg) rotateX(" + (-ty * 10 * ease(free)).toFixed(2) + "deg)";
    for (var i = 0; i < N; i++) {
      var k = cards[i], side = i % 2 ? 1 : -1, row = Math.floor(i / 2) % 3, slot = Math.floor(i / 6);
      // wall: two columns of three, receding in depth, turned toward the aisle
      var ax = side * W * .34, ay = (row - 1) * ch * 1.08, az = -slot * cw * 1.5 - 120, ar = -side * 62;
      // field: spread past the edges, a clear hole in the middle for the line
      var bx = k.fx * W * 1.5, by = k.fy * H * 1.4, bz = k.fz;
      if (Math.abs(bx) < W * .2 && Math.abs(by) < H * .17) bx += (bx < 0 ? -1 : 1) * W * .22;
      var t = ease(clamp((free - k.d * .3) / .7));
      // depth parallax: the nearer the post, the further it slides against the cursor
      var near = clamp((bz + 1400) / 1500) * t;
      bx -= tx * W * .22 * near; by -= ty * H * .18 * near;
      k.el.style.transform = "translate3d(" + lerp(ax, bx, t).toFixed(1) + "px," + lerp(ay, by, t).toFixed(1) + "px," + lerp(az, bz, t).toFixed(1) + "px) rotateY(" + lerp(ar, 0, t).toFixed(2) + "deg) scale(" + S.toFixed(4) + ")";
    }
    var b = range(p, .62, .78);
    bio.style.opacity = b.toFixed(3);
    bio.style.filter = "blur(" + ((1 - b) * 10).toFixed(1) + "px)";
    room.classList.toggle("is-field", free >= 1);
    if (Math.abs(mx - tx) > .002 || Math.abs(my - ty) > .002) tick();
  }
  function tick() { if (!raf) raf = requestAnimationFrame(frame); }

  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", function () { size(); tick(); });
  room.addEventListener("pointermove", function (e) { mx = e.clientX / W - .5; my = e.clientY / H - .5; tick(); });
  size(); tick();
};

(function () {
  var room = document.querySelector(".room:not(.sec-room)");   // case studies build their own
  if (!room) return;
  var NANCY = { handle: "dra.nancyvaldes", avatar: "nancy-avatar" };
  var IDUNNA = { handle: "idunna.mx", avatar: "idunna-avatar" };
  var posts = [];
  for (var n = 1; n <= 12; n++) {
    var nn = (n < 10 ? "0" : "") + n;
    posts.push({ key: "nancy-ig-nancy-" + nn, acct: NANCY }, { key: "nancy-ig-idunna-" + nn, acct: IDUNNA });
  }
  for (n = 1; n <= 5; n++) posts.push({ key: "nancy-2026-0" + n, acct: NANCY });
  createRoom(room, posts, "case.html?story=nancy", 13);
})();
