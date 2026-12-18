/* Luis Moreno: the index of all work (work.html, at the site root).
   Everything here is read from data/projects.js, so adding a project there
   adds it here. One row of type buttons, one grid, one viewer. The address
   carries the type (?type=email) and the open project (#rove-campaigns), so
   any view can be sent to someone as a link. */
(function () {
  "use strict";
  if (typeof PROJECTS === "undefined") return;

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var fine = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  var A = "assets/";
  function thumb(k) { return A + "thumb/" + k + ".webp"; }
  function full(k) { return A + "full/" + k + ".webp"; }
  function poster(k) { return A + "poster/" + k + ".webp"; }
  function video(k) { return A + "video/" + k + ".mp4"; }
  function preview(k) { return A + "preview/" + k + ".mp4"; }
  function dims(k) { return (typeof IMAGES !== "undefined" && IMAGES[k]) || null; }
  function vmeta(k) { return (typeof VIDEOS !== "undefined" && VIDEOS[k]) || null; }
  function pieces(p) { return (p.images ? p.images.length : 0) + (p.videos ? p.videos.length : 0); }
  function clock(s) { s = Math.round(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function altFor(p, i) {
    var n = pieces(p);
    return p.client + ", " + p.title + (n > 1 ? " (" + (i + 1) + " of " + n + ")" : "");
  }
  function storyFor(id) {
    if (typeof STORIES === "undefined") return null;
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].projects.indexOf(id) !== -1) return STORIES[i];
    return null;
  }

  /* ------------------------------------------------------------ the types
     One entry per button, in the order they are shown. `cat` is the
     category name used in data/projects.js. AI overlaps: a project counts
     under it when its category is AI or it is marked isAI. */
  var TYPES = [
    { slug: "all", label: "all work", chip: "all", cat: null,
      note: "every project, newest first. pick a type to narrow it down." },
    { slug: "email", label: "email", chip: "email", cat: "Email",
      note: "campaign, lifecycle and product education emails for ecommerce brands." },
    { slug: "advertising", label: "ads", chip: "ads", cat: "Advertising",
      note: "paid social sets, carousels and display banners, resized for every placement." },
    { slug: "motion", label: "motion", chip: "motion", cat: "Motion",
      note: "animated email heroes, campaign video and brand film." },
    { slug: "web-ui", label: "web & ui", chip: "web & ui", cat: "Web & UI",
      note: "landing pages, ecommerce sites and app ui." },
    { slug: "branding", label: "branding", chip: "branding", cat: "Branding",
      note: "identity systems, logos and rebrands." },
    { slug: "packaging", label: "packaging", chip: "packaging", cat: "Packaging",
      note: "cartons and printer-ready dielines, several of them bilingual en/fr." },
    { slug: "social", label: "social", chip: "social", cat: "Social",
      note: "organic feed systems for clinics and wellness brands, in Spanish." },
    { slug: "retail", label: "retail", chip: "retail", cat: "Retail",
      note: "free-standing displays, cooler wraps and shelf blades, render through to dielines." },
    { slug: "presentations", label: "decks", chip: "decks", cat: "Presentations",
      note: "pitch, investor and company decks." },
    { slug: "ai", label: "ai", chip: "ai", cat: "AI",
      note: "generated film, image-to-video tests and ai-assisted product imagery." }
  ];
  var bySlug = {}, byCat = {}, byId = {};
  TYPES.forEach(function (t) { bySlug[t.slug] = t; if (t.cat) byCat[t.cat] = t; });
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  function isAI(p) { return p.category === "AI" || p.isAI === true; }
  function inType(p, t) {
    if (!t.cat) return true;
    if (t.slug === "ai") return isAI(p);
    return p.category === t.cat;
  }
  function typeOf(p) { return byCat[p.category] || TYPES[0]; }
  TYPES.forEach(function (t) { t.count = PROJECTS.filter(function (p) { return inType(p, t); }).length; });

  /* ---------------------------------------------------------- newest first
     The year comes from the project. The few without one were all added in
     2026, so they sort with that year. The email programmes listed in
     LATEST lead it, in the order given. Inside a year the file order holds. */
  var LATEST = ["puregenius-emails", "snow-emails", "kauai-emails", "unicorn-emails", "milano-emails",
    "ahualoa-emails", "c365-emails", "nole-emails", "ff-emails", "oneoff-emails"];
  var ROWS = PROJECTS.map(function (p, i) {
    var at = LATEST.indexOf(p.id);
    return { p: p, i: i, y: p.year ? parseInt(p.year, 10) || 2026 : 2026, late: at === -1 ? 0 : LATEST.length - at };
  });
  function newest(a, b) { return b.y - a.y || b.late - a.late || a.i - b.i; }

  function listFor(t) {
    var rows = ROWS.filter(function (r) { return inType(r.p, t); }).sort(newest);
    if (t.cat) return rows.map(function (r) { return r.p; });
    // everything: inside each year, one project per type in turn, so the
    // first screen shows the range instead of seventeen emails in a row
    var out = [], years = {}, order = [];
    rows.forEach(function (r) {
      if (!years[r.y]) { years[r.y] = []; order.push(r.y); }
      years[r.y].push(r.p);
    });
    order.forEach(function (y) {
      var bucket = {};
      years[y].forEach(function (p) { (bucket[p.category] = bucket[p.category] || []).push(p); });
      var more = true;
      while (more) {
        more = false;
        for (var k = 1; k < TYPES.length; k++) {
          var b = bucket[TYPES[k].cat];
          if (b && b.length) { out.push(b.shift()); more = true; }
        }
      }
    });
    return out;
  }

  /* ----------------------------------------------------------------- tags
     The red tag is the type. The two after it say what kind of piece it
     is before they say what sector it was for. */
  var SAME = { "Web & UI": ["Web & UI", "Web"], "Presentations": ["Presentation"], "Advertising": ["Advertising"] };
  var KIND = ["Paid Social", "Email", "Advertising", "Social", "Motion", "Packaging", "Retail", "Campaign", "Carousel",
    "Banner", "Landing Page", "Email Production", "AI-Assisted", "Dielines", "POS", "Print", "Logo", "Identity",
    "Pitch Deck", "UI/UX", "Product Design", "Design System", "Brand Film", "Bilingual EN/FR", "Spanish",
    "Art Direction", "Product Photography", "Editorial", "3D Mockup", "Data Visualisation", "Lead Generation"];
  var SAY = { "Advertising": "Ads" };
  function tagsFor(p, max) {
    var skip = SAME[p.category] || [p.category];
    var list = (p.tags || []).filter(function (t) { return skip.indexOf(t) === -1 && t !== p.category; });
    var ranked = list.map(function (t, i) {
      var k = KIND.indexOf(t);
      return { t: t, k: k === -1 ? 100 + i : k };
    }).sort(function (a, b) { return a.k - b.k; });
    if (max) ranked = ranked.slice(0, max);
    return ranked.map(function (r) { var t = SAY[r.t] || r.t; return /^(Spanish|LinkedIn|Instagram)$/.test(t) ? t : t.toLowerCase(); });
  }
  function tagRow(host, p, max) {
    host.textContent = "";
    host.appendChild(el("span", "tag tag-on", typeOf(p).chip));
    tagsFor(p, max).forEach(function (t) { host.appendChild(el("span", "tag", t)); });
  }

  /* ------------------------------------------------------------- elements */
  var head = $(".ix-head");
  var titleH = $(".ix-title"), titleEl = $("#ix-title"), countEl = $("#ix-count"), noteEl = $("#ix-note");
  var typesNav = $("#types"), grid = $("#grid"), jump = $("#tp-jump");
  var vw = $("#viewer"), vwScroll = $("#vw-scroll"), vwPieces = $("#vw-pieces");

  var state = { type: null, list: [], open: null };
  var cards = [], colN = 0, lastFocus = null;

  /* the buttons */
  var chips = TYPES.map(function (t) {
    var b = el("button", "tp");
    b.type = "button";
    b._t = t;
    b.appendChild(document.createTextNode(t.chip));
    b.appendChild(el("span", "tp-n", String(t.count)));
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { setType(t, { scroll: true }); });
    typesNav.appendChild(b);
    return b;
  });

  /* --------------------------------------------------------------- cards */
  function coverOf(p) {
    if (p.images && p.images.length) {
      var d = dims(p.images[0]);
      return { src: thumb(p.images[0]), r: d ? d[1] / d[0] : 1.25 };
    }
    if (p.videos && p.videos.length) {
      var m = vmeta(p.videos[0]);
      return { src: poster(p.videos[0]), r: m ? m.h / m.w : .5625, video: p.videos[0], dur: m ? m.dur : 0 };
    }
    return null;
  }
  function card(p, i) {
    var c = coverOf(p);
    var a = el("a", "card");
    a.href = "#" + p.id;
    a.setAttribute("data-id", p.id);
    a.style.setProperty("--i", Math.min(i, 11));
    var r = c ? clamp(c.r, .5625, 1.4) : 1.25;
    var frame = el("span", "card-frame");
    frame.style.aspectRatio = "1 / " + r.toFixed(4);
    if (c) {
      var im = new Image();
      im.alt = "";
      im.decoding = "async";
      im.loading = i < 6 ? "eager" : "lazy";
      im.src = c.src;
      frame.appendChild(im);
      if (c.video) frame.appendChild(el("span", "card-badge mono", "video" + (c.dur ? " " + clock(c.dur) : "")));
    }
    a.appendChild(frame);
    var tags = el("span", "win-tags mono");
    tagRow(tags, p, 2);
    a.appendChild(tags);
    a.appendChild(el("span", "card-name", p.client));
    a.appendChild(el("span", "card-what", p.title));
    var n = pieces(p);
    a.appendChild(el("span", "card-meta mono", (p.year ? p.year + " · " : "") + n + (n === 1 ? " piece" : " pieces")));
    a._r = r;
    a._video = c && c.video;
    return a;
  }

  /* Cards go into columns, each one into the shortest so far. Heights are
     known from the data, so nothing has to load before it is laid out. */
  function colsFor() { var w = window.innerWidth; return w < 761 ? 2 : w < 1560 ? 3 : 4; }
  function layout() {
    var n = colsFor(), cols = [], hs = [], i;
    colN = n;
    grid.textContent = "";
    for (i = 0; i < n; i++) { var c = el("div", "grid-col"); cols.push(c); hs.push(0); grid.appendChild(c); }
    var cap = n === 2 ? .66 : .36;   // the caption, in column widths
    cards.forEach(function (a) {
      var k = 0;
      for (var j = 1; j < n; j++) if (hs[j] < hs[k] - .02) k = j;
      cols[k].appendChild(a);
      hs[k] += a._r + cap;
    });
  }

  /* ---------------------------------------------------------- the address */
  function urlFor(t, id) {
    return location.pathname + (t && t.cat ? "?type=" + t.slug : "") + (id ? "#" + id : "");
  }
  function readURL() {
    var m = /[?&]type=([a-z-]+)/.exec(location.search);
    var id = "";
    try { id = decodeURIComponent(location.hash.replace(/^#/, "")); } catch (err) { id = ""; }
    return { t: (m && bySlug[m[1]]) || TYPES[0], id: byId[id] ? id : null };
  }
  function pageTitle() {
    return (state.type && state.type.cat ? state.type.label + " work" : "work") + ", Luis Moreno";
  }

  /* -------------------------------------------------------- choose a type */
  function setType(t, o) {
    o = o || {};
    var first = !state.type;
    state.type = t;
    state.list = listFor(t);
    chips.forEach(function (b) { b.setAttribute("aria-pressed", b._t === t ? "true" : "false"); });
    titleEl.textContent = t.label;
    countEl.textContent = state.list.length;
    noteEl.textContent = t.note;
    jump.textContent = t.chip + " · " + state.list.length + " · change type";
    cards = state.list.map(card);
    layout();
    if (!reduce) {
      grid.classList.remove("is-fresh");
      titleH.classList.remove("is-swap");
      void grid.offsetWidth;   // restart both animations
      grid.classList.add("is-fresh");
      if (!first) titleH.classList.add("is-swap");
    }
    document.title = pageTitle();
    if (o.url !== false) history.replaceState(history.state, "", urlFor(t, state.open));
    if (o.scroll) {
      // picked from deep in the list: start the new list from its top
      var top = head.offsetTop + head.offsetHeight;
      if (window.scrollY > top) window.scrollTo(0, top);
    }
  }

  /* ------------------------------------------------------------ the viewer */
  function navList() {
    var has = state.list.some(function (p) { return p.id === state.open; });
    return has ? state.list : listFor(TYPES[0]);
  }
  function fact(host, k, v) { host.appendChild(el("dt", "", k)); host.appendChild(el("dd", "", v)); }

  var pcIO = null;
  function fill(p) {
    var t = typeOf(p), list = navList(), at = 0, n = pieces(p);
    for (var i = 0; i < list.length; i++) if (list[i].id === p.id) at = i;

    $("#vw-where").textContent = (list === state.list && state.type.cat ? state.type.chip : "all work") +
      " · " + (at + 1) + " / " + list.length;
    tagRow($("#vw-tags"), p, 0);
    $("#vw-title").textContent = p.client;
    $("#vw-sub").textContent = p.title;
    $("#vw-sum").textContent = p.summary || "";

    var facts = $("#vw-facts");
    facts.textContent = "";
    if (p.year) fact(facts, "year", p.year);
    fact(facts, "type", t.label);
    fact(facts, "pieces", String(n));

    var links = $("#vw-links");
    links.textContent = "";
    var story = storyFor(p.id);
    if (story) {
      var cs = el("a", "", "read the " + story.client + " case study ");
      cs.href = "case.html?story=" + story.id;
      cs.appendChild(el("span", "ico ico-arrow"));
      links.appendChild(cs);
    }
    if (p.link) {
      var lv = el("a", "", (p.linkLabel || "open the live prototype") + " ");
      lv.href = p.link;
      lv.target = "_blank";
      lv.rel = "noopener";
      lv.appendChild(el("span", "ico ico-out"));
      links.appendChild(lv);
    }
    links.hidden = !links.childNodes.length;

    // the pieces: motion first, then stills
    vwPieces.textContent = "";
    vwPieces.classList.toggle("is-solo", n < 3);
    var idx = 0;
    (p.videos || []).forEach(function (name) {
      var m = vmeta(name);
      var fig = el("figure", "pc" + (m && m.w > m.h * 1.25 ? " is-wide" : ""));
      var v = document.createElement("video");
      v.controls = true;
      v.playsInline = true;
      v.preload = idx === 0 ? "metadata" : "none";
      v.poster = poster(name);
      v.src = video(name);
      if (m) { v.width = m.w; v.height = m.h; }
      v.setAttribute("aria-label", altFor(p, idx));
      v.addEventListener("play", function () {     // one video at a time
        $$("video", vwPieces).forEach(function (o) { if (o !== v) o.pause(); });
      });
      fig.appendChild(v);
      var cap = el("figcaption", "mono");
      cap.appendChild(el("span", "", (idx + 1) + " / " + n));
      if (m) cap.appendChild(el("span", "", "video " + clock(m.dur)));
      fig.appendChild(cap);
      vwPieces.appendChild(fig);
      idx++;
    });
    (p.images || []).forEach(function (key) {
      var d = dims(key);
      var fig = el("figure", "pc" + (d && d[2] > d[3] * 1.25 ? " is-wide" : ""));
      var open = el("a", "pc-open");
      open.href = full(key);
      open.target = "_blank";
      open.rel = "noopener";
      var im = new Image();
      im.alt = altFor(p, idx);
      im.decoding = "async";
      im.loading = idx < 2 ? "eager" : "lazy";
      if (d) { im.width = d[2]; im.height = d[3]; }
      im.src = full(key);
      open.appendChild(im);
      fig.appendChild(open);
      var cap = el("figcaption", "mono");
      cap.appendChild(el("span", "", (idx + 1) + " / " + n));
      cap.appendChild(el("span", "pc-full", "click to open full size"));
      fig.appendChild(cap);
      vwPieces.appendChild(fig);
      idx++;
    });

    // each piece arrives as it scrolls into view; a row of two comes in one after the other
    if (pcIO) pcIO.disconnect();
    if (!reduce && window.IntersectionObserver) {
      pcIO = new IntersectionObserver(function (rows) {
        rows.forEach(function (r, i) {
          if (!r.isIntersecting) return;
          r.target.style.transitionDelay = (i * 0.09) + "s";
          r.target.classList.add("in");
          pcIO.unobserve(r.target);
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
      $$(".pc", vwPieces).forEach(function (f) { f.classList.add("pc-wait"); pcIO.observe(f); });
    }

    var nx = list[(at + 1) % list.length];
    $("#vw-up-n").textContent = nx.client;
    $("#vw-up").hidden = list.length < 2;
    $("#vw-prev").disabled = $("#vw-next").disabled = list.length < 2;
  }

  function openViewer(id, push, from) {
    var p = byId[id];
    if (!p) return;
    var was = !!state.open;
    if (!was) lastFocus = from || document.activeElement;
    state.open = id;
    fill(p);
    vw.hidden = false;
    document.body.classList.add("is-viewing");
    vwScroll.scrollTop = 0;
    vw.classList.remove("is-in");
    if (!was && !reduce && push) {   // opened from a card: it rises in. From a link it is simply there.
      void vw.offsetWidth;
      vw.classList.add("is-in");
    }
    // one history entry per visit to the viewer, however many projects are stepped through
    if (push && !was) history.pushState({ viewer: true }, "", urlFor(state.type, id));
    else if (was) history.replaceState(history.state, "", urlFor(state.type, id));
    document.title = p.client + ", " + p.title + " · Luis Moreno";
    if (!was) $("#vw-close").focus();
  }
  function closeViewer(byHand) {
    if (!state.open) return;
    $$("video", vw).forEach(function (v) { v.pause(); });
    state.open = null;
    vw.hidden = true;
    document.body.classList.remove("is-viewing");
    vwPieces.textContent = "";   // nothing keeps downloading behind the page
    document.title = pageTitle();
    if (byHand) {
      // opened from a card: Back closes it too, so use it. Opened from a
      // link someone sent: there is nothing behind it, just clear the address.
      if (history.state && history.state.viewer) history.back();
      else history.replaceState(null, "", urlFor(state.type, null));
    }
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function step(dir) {
    var list = navList(), at = 0;
    if (list.length < 2) return;
    for (var i = 0; i < list.length; i++) if (list[i].id === state.open) at = i;
    openViewer(list[(at + dir + list.length) % list.length].id, false);
  }

  $("#vw-close").addEventListener("click", function () { closeViewer(true); });
  $("#vw-prev").addEventListener("click", function () { step(-1); });
  $("#vw-next").addEventListener("click", function () { step(1); });
  $("#vw-up").addEventListener("click", function () { step(1); });

  document.addEventListener("keydown", function (ev) {
    if (!state.open) return;
    if (ev.key === "Escape") { ev.preventDefault(); closeViewer(true); return; }
    var inVideo = ev.target && ev.target.tagName === "VIDEO";
    if (ev.key === "ArrowRight" && !inVideo) { step(1); return; }
    if (ev.key === "ArrowLeft" && !inVideo) { step(-1); return; }
    if (ev.key === "Tab") {          // focus stays inside the viewer while it is open
      var f = $$("button, a[href], video", vw).filter(function (e) { return !e.disabled && e.offsetParent !== null; });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); }
      else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
      else if (!vw.contains(document.activeElement)) { ev.preventDefault(); a.focus(); }
    }
  });

  /* ----------------------------------------------------------- the grid */
  grid.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest(".card");
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    openViewer(a.getAttribute("data-id"), true, a);
  });

  // a motion project plays its silent preview under the pointer
  if (fine && !reduce) {
    grid.addEventListener("pointerover", function (ev) {
      var a = ev.target.closest && ev.target.closest(".card");
      if (!a || !a._video || (ev.relatedTarget && a.contains(ev.relatedTarget))) return;
      var v = a._v;
      if (!v) {
        v = a._v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
        v.setAttribute("aria-hidden", "true");
        v.src = preview(a._video);
        $(".card-frame", a).insertBefore(v, $(".card-badge", a));
        v.addEventListener("playing", function () { v.classList.add("is-on"); });
      }
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    });
    grid.addEventListener("pointerout", function (ev) {
      var a = ev.target.closest && ev.target.closest(".card");
      if (!a || !a._v || (ev.relatedTarget && a.contains(ev.relatedTarget))) return;
      a._v.pause();
      a._v.classList.remove("is-on");
    });
  }

  /* on a phone the buttons scroll away: a small one stays to bring them back */
  jump.hidden = false;
  jump.addEventListener("click", function () {
    window.scrollTo({ top: head.offsetTop + head.offsetHeight - 12, behavior: reduce ? "auto" : "smooth" });
  });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (rows) {
      jump.classList.toggle("is-on", !rows[0].isIntersecting && rows[0].boundingClientRect.top < 0);
    }).observe(typesNav);
  }

  /* ----------------------------------------------------------------- go */
  function route() {
    var u = readURL();
    if (u.t !== state.type) setType(u.t, { url: false });
    if (u.id) openViewer(u.id, false);
    else if (state.open) closeViewer(false);
  }
  window.addEventListener("popstate", route);
  window.addEventListener("resize", function () { if (colsFor() !== colN) layout(); });
  route();
})();
