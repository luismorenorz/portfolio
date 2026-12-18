/* =========================================================================
   Case study renderer. Reads ?story=<id>, builds the page from
   data/stories.js, then drives it from the scroll position:
   the cover drifts and darkens, the opening line and the quote light up word
   by word, full-bleed pictures open as they arrive, pairs and trios move at
   different speeds, and "strip" feeds slide sideways while the page holds.
   ========================================================================= */

(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fullSrc(k) { return "assets/full/" + k + ".webp"; }
  function thumbSrc(k) { return "assets/thumb/" + k + ".webp"; }
  function posterSrc(k) { return "assets/poster/" + k + ".webp"; }
  function videoSrc(k) { return "assets/video/" + k + ".mp4"; }
  function dims(k) { return (typeof IMAGES !== "undefined" && IMAGES[k]) || null; }
  function vmeta(k) { return (typeof VIDEOS !== "undefined" && VIDEOS[k]) || null; }
  function ratio(k) { var d = dims(k); return d ? d[3] / d[2] : 1; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function img(key, alt, eager) {
    var i = el("img");
    i.src = fullSrc(key);
    var d = dims(key);
    if (d) { i.width = d[2]; i.height = d[3]; }
    i.alt = alt || "";
    i.loading = eager ? "eager" : "lazy";
    i.decoding = "async";
    return i;
  }

  function figure(key, alt) {
    var f = el("figure");
    if (ratio(key) > 2) f.className = "is-long";      // shelf blades and full web pages
    f.appendChild(img(key, alt));
    return f;
  }

  function videoFig(key, alt) {
    var f = el("figure");
    var v = el("video");
    v.src = videoSrc(key);
    v.poster = posterSrc(key);
    v.controls = true; v.playsInline = true; v.preload = "none";
    var m = vmeta(key);
    if (m) { v.width = m.w; v.height = m.h; }
    v.setAttribute("aria-label", alt || "");
    v.addEventListener("play", function () {      // never two clips at once
      Array.prototype.forEach.call(document.querySelectorAll("video"), function (o) { if (o !== v) o.pause(); });
    });
    f.appendChild(v);
    return f;
  }

  /* the burn from the home page: a multiply tint over the photo, then the flame */
  function burnCanvases() {
    var frag = document.createDocumentFragment();
    ["burn burn-tint", "burn burn-core"].forEach(function (c) {
      var cv = el("canvas", c); cv.setAttribute("aria-hidden", "true"); frag.appendChild(cv);
    });
    return frag;
  }

  /* titles rise word by word from behind a mask */
  function maskWords(node, text) {
    text.split(/\s+/).forEach(function (w, i) {
      if (i) node.appendChild(document.createTextNode(" "));
      var o = el("span", "mw"), n = el("span", null, w);
      n.style.transitionDelay = (i * 0.06).toFixed(2) + "s";
      o.appendChild(n); node.appendChild(o);
    });
    return node;
  }

  /* short clips inside a pair play like a photograph that moves */
  function loopFig(key, alt) {
    var f = videoFig(key, alt), v = f.querySelector("video");
    v.controls = false; v.muted = true; v.loop = true; v.preload = "metadata";
    if (!reduce) v.autoplay = true;
    return f;
  }

  /* one span per word, so the scroll can light them in order */
  function words(node, text) {
    text.split(/\s+/).forEach(function (w, i) {
      if (i) node.appendChild(document.createTextNode(" "));
      node.appendChild(el("span", "w", w));
    });
    node.classList.add("lit-words");
    return node;
  }

  /* a post shown as a post: the account above it, the actions below, nothing else */
  var IG_ICONS = {
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    like: '<path d="M12 20.3s-7.6-4.7-7.6-10.4a4.3 4.3 0 0 1 7.6-2.8 4.3 4.3 0 0 1 7.6 2.8c0 5.7-7.6 10.4-7.6 10.4z"/>',
    comment: '<path d="M20.4 16.6A8.6 8.6 0 1 0 17 19.9l4.1 1.2z"/>',
    share: '<path d="M21.3 3.2 2.9 9.9l7.4 3.4zm0 0-7.5 17.9-3.5-7.8"/>',
    save: '<path d="M18.4 20.8 12 15.4l-6.4 5.4V3.6h12.8z"/>'
  };
  function igIcon(name, cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("class", "ig-i" + (cls ? " " + cls : ""));
    s.innerHTML = IG_ICONS[name];
    return s;
  }
  /* a perpetual row: the pictures twice over, so the -50% loop has no seam */
  function marquee(srcs, cls) {
    var m = el("div", "mq " + cls), t = el("div", "mq-track");
    for (var pass = 0; pass < 2; pass++) srcs.forEach(function (src) {
      var i = el("img"); i.src = src; i.alt = ""; i.loading = "lazy"; i.decoding = "async";
      if (pass) i.setAttribute("aria-hidden", "true");
      t.appendChild(i);
    });
    m.appendChild(t);
    return m;
  }

  /* sizes given: lazy, and the 720px thumb when the screen does not need the full file */
  function igPost(key, alt, acct, sizes) {
    var f = el("figure", "ig-post");
    var head = el("div", "ig-head");
    var av = el("img", "ig-av");
    av.src = "assets/thumb/" + acct.avatar + ".webp"; av.alt = ""; av.width = av.height = 32;
    head.appendChild(av);
    head.appendChild(el("span", "ig-user", acct.handle));
    head.appendChild(igIcon("more", "ig-more"));
    f.appendChild(head);
    var media = el("div", "ig-media");
    var pic = img(key, alt, !sizes);
    if (sizes) { var d = dims(key); pic.srcset = thumbSrc(key) + " 720w, " + fullSrc(key) + " " + (d ? d[2] : 1080) + "w"; pic.sizes = sizes; }
    media.appendChild(pic);
    f.appendChild(media);
    var act = el("div", "ig-act");
    ["like", "comment", "share"].forEach(function (n) { act.appendChild(igIcon(n)); });
    act.appendChild(igIcon("save", "ig-save"));
    f.appendChild(act);
    return f;
  }

  /* one giant word behind a pinned scene, so the scene says what it is */
  function bgWord(text, parent, cls) {
    if (!text) return null;
    var w = el("p", "bg-word" + (cls ? " " + cls : ""), text);
    w.setAttribute("aria-hidden", "true");
    parent.appendChild(w);
    return w;
  }
  function cap(text, parent) { if (text) parent.appendChild(el("p", "mono cap", text)); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ------------------------------------------------------------- render */
  function render(story) {
    var root = $(".case");
    document.title = story.client + ", " + story.title + " | " + SITE.name;
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", story.line);

    /* cover */
    var hero = el("header", "hero");
    var bg = el("div", "hero-bg");
    var cover = img(story.cover.image, "", true);
    cover.fetchPriority = "high";
    if (story.cover.pos) bg.style.setProperty("--pos", story.cover.pos);
    bg.style.setProperty("--cover", "url(" + fullSrc(story.cover.image) + ")");
    bg.appendChild(cover);
    hero.appendChild(bg);
    hero.appendChild(el("div", "hero-shade"));
    hero.appendChild(burnCanvases());

    var copy = el("div", "hero-copy");
    var h1 = el("h1", "hero-title");
    story.client.split(" ").forEach(function (w, i) {
      if (i) h1.appendChild(document.createTextNode(" "));
      var outer = el("span", "hw");
      var inner = el("span", null, w);
      inner.style.transitionDelay = (0.08 + i * 0.07) + "s";
      outer.appendChild(inner);
      h1.appendChild(outer);
    });
    copy.appendChild(h1);
    copy.appendChild(el("p", "hero-sub", story.title));
    hero.appendChild(copy);

    var hm = el("div", "hero-meta mono");
    hm.appendChild(el("p", null, story.disciplines.join(" / ")));
    var cue = el("p", "hero-cue");
    cue.appendChild(el("span", null, "scroll"));
    cue.appendChild(el("i"));
    hm.appendChild(cue);
    hm.appendChild(el("p", null, story.year));
    hero.appendChild(hm);
    root.appendChild(hero);

    /* the opening line, then the facts */
    var intro = el("section", "intro");
    intro.appendChild(words(el("p", "intro-line"), story.line));
    root.appendChild(intro);

    var facts = el("dl", "facts");
    [["client", story.client], ["year", story.year], ["role", story.role]].forEach(function (pair) {
      var d = el("div");
      d.appendChild(el("dt", "mono", pair[0]));
      d.appendChild(el("dd", null, pair[1]));
      facts.appendChild(d);
    });
    var dv = el("div");
    dv.appendChild(el("dt", "mono", "deliverables"));
    var dd = el("dd"), ul = el("ul");
    story.deliverables.forEach(function (x) { ul.appendChild(el("li", null, x)); });
    dd.appendChild(ul); dv.appendChild(dd); facts.appendChild(dv);
    root.appendChild(facts);

    /* chapters */
    var rooms = [];
    story.sections.forEach(function (sec) {
      var alt = sec.caption || (story.client + ", " + story.title);
      var s = null;

      if (sec.kind === "text") {
        s = el("section", "sec sec-text rise");
        s.appendChild(maskWords(el("h2"), sec.title));
        s.appendChild(el("p", null, sec.body));

      } else if (sec.kind === "quote") {
        s = el("section", "sec-quote");
        s.appendChild(words(el("blockquote", "quote"), sec.text));
        if (sec.boards) s.appendChild(marquee(sec.boards.map(function (k) { return "assets/full/" + k + ".webp"; }), "mq-boards to-right"));

      } else if (sec.kind === "full") {
        var tall = sec.image && ratio(sec.image) > 1.6;
        s = el("section", "sec sec-full" + (tall ? " is-tall" : "") + (sec.size ? " is-" + sec.size : ""));
        var f = sec.video ? videoFig(sec.video, alt) : el("figure");
        if (sec.image) {
          f.appendChild(img(sec.image, alt));
          if (!tall) f.setAttribute("data-open", "");
        }
        s.appendChild(f);
        if (sec.caption && sec.image && !tall) {
          var gc = el("p", "glass-cap", sec.caption);
          gc.setAttribute("aria-hidden", "true");          // the alt already says it
          f.appendChild(gc);
        } else cap(sec.caption, s);

      } else if (sec.kind === "duo" || sec.kind === "trio") {
        s = el("section", "sec sec-" + sec.kind);
        var row = el("div", "row");
        sec.images.forEach(function (k, i) {
          var vm = vmeta(k);
          if (vm && vm.h > vm.w) s.classList.add("has-portrait");
          var fg = vm ? loopFig(k, alt) : figure(k, alt);
          fg.classList.add("blur-in");
          fg.setAttribute("data-speed", [0.04, -0.06, 0.02][i]);
          row.appendChild(fg);
        });
        s.appendChild(row);
        cap(sec.caption, s);

      } else if (sec.kind === "aside") {
        s = el("section", "sec sec-aside rise");
        var af = figure(sec.image, sec.title); af.classList.add("blur-in");
        s.appendChild(af);
        var box = el("div");
        box.appendChild(maskWords(el("h3"), sec.title));
        box.appendChild(el("p", null, sec.body));
        s.appendChild(box);

      } else if (sec.kind === "reel") {
        s = el("section", "sec sec-reel");
        var rr = el("div", "row");
        if (sec.phone) s.classList.add("is-phones");
        sec.videos.forEach(function (k, i) {
          var vf = videoFig(k, alt);
          if (sec.phone) { vf.classList.add("phone", "blur-in"); vf.setAttribute("data-speed", [0.05, -0.07, 0.03][i % 3]); }
          rr.appendChild(vf);
        });
        s.appendChild(rr);
        cap(sec.caption, s);

      } else if (sec.kind === "cast") {
        /* the characters' turnarounds on repeat: the owner drifts right, the outlet left */
        s = el("section", "sec-cast");
        s.setAttribute("aria-label", "The two characters, front, three-quarter, side and back");
        sec.rows.forEach(function (k, i) {
          var src = "assets/full/" + k + ".webp";
          s.appendChild(marquee([src, src, src, src], "mq-cast mq-cast-" + (i + 1) + (i % 2 ? "" : " to-right")));
        });

      } else if (sec.kind === "flight") {
        /* posts fly at the camera from a point behind the words */
        s = el("section", "sec sec-flight" + (reduce ? " is-static" : ""));
        var stage = el("div", "fl-stage");
        var ws = el("p", "fl-words");
        sec.words.forEach(function (w) { ws.appendChild(el("span", null, w)); });
        stage.appendChild(ws);
        if (sec.tag) stage.appendChild(el("p", "mono fl-tag", sec.tag));
        var sizes = [1, .78, 1.22, .9, 1.1, .72, 1.3, .86];
        sec.images.forEach(function (k, i) {
          var pf;
          if (sec.ig) {
            var acct = sec.ig.filter(function (a) { return k.indexOf(a.prefix) === 0; })[0] || sec.ig[0];
            pf = igPost(k, alt, acct);
          } else {
            pf = el("figure", "fl-plain");
            var pi = el("img"); pi.src = thumbSrc(k); pi.alt = alt; pi.loading = "lazy"; pi.decoding = "async";
            var dd = dims(k); if (dd) { pi.width = dd[0]; pi.height = dd[1]; }
            pf.appendChild(pi);
          }
          pf.classList.add("fl-post");
          var a = i * 2.39996;                              // golden angle: no two leave the same way
          pf._dx = Math.cos(a); pf._dy = Math.sin(a) * .8;
          pf.style.setProperty("--k", sizes[i % sizes.length]);
          stage.appendChild(pf);
        });
        s.appendChild(stage);
        cap(sec.caption, s);

      } else if (sec.kind === "brandfilm") {
        /* the logos played like a brand film: wipe, triptych, lockup under a selection box,
           the second name, the palette stacking, then a wall of wordmarks */
        s = el("section", "sec-bf" + (reduce ? " is-static" : ""));
        var bst = el("div", "bf-stage");
        var M = sec.marks;
        function mark(m, color, cls) {
          var sp = el("span", "bf-mark" + (cls ? " " + cls : ""));
          sp.style.setProperty("--src", "url(assets/brand/" + m.file + ")");
          sp.style.setProperty("--ar", m.ar);
          sp.style.backgroundColor = color;
          sp.setAttribute("role", "img"); sp.setAttribute("aria-label", m.label);
          return sp;
        }
        function layer(cls, bg) { var l = el("div", "bf-l " + cls); if (bg) l.style.background = bg; bst.appendChild(l); return l; }
        function selBox(child, label) {
          var b = el("div", "bf-sel");
          b.appendChild(child);
          ["tl", "tr", "bl", "br"].forEach(function (c) { b.appendChild(el("i", "bf-h bf-" + c)); });
          b.appendChild(el("span", "mono bf-tag", label));
          return b;
        }
        var C = sec.colors;
        layer("bf-wipe", C.violet);
        var tri = layer("bf-tri");
        [[C.violet, C.blush], [C.blush, C.terracotta], [C.violet, C.blush]].forEach(function (c) {
          var col = el("div", "bf-col"); col.style.background = c[0];
          col.appendChild(mark(M.symbol, c[1], "bf-sym"));
          tri.appendChild(col);
        });
        var lk = layer("bf-lock", C.blush);
        lk.appendChild(mark(M.symbol, C.terracotta, "bf-sym bf-ghost"));
        lk.appendChild(selBox(mark(M.lockup, C.violet, "bf-big"), M.lockup.file + " · " + M.lockup.size));
        var wd = layer("bf-word", C.violet);
        wd.appendChild(mark(M.wordmark, C.blush, "bf-big"));
        var idl = layer("bf-second", C.sage);
        idl.appendChild(selBox(mark(M.second, C.ink, "bf-big"), M.second.file + " · " + M.second.size));
        var pal = layer("bf-pal", C.ink);
        sec.palette.forEach(function (c) {
          var row = el("div", "bf-row"); row.style.background = c.hex; row.style.color = c.ink;
          row.appendChild(el("span", "bf-name", c.name));
          row.appendChild(el("span", "mono", c.hex.replace("#", "").toLowerCase() + " · " + c.use));
          pal.appendChild(row);
        });
        var wall = layer("bf-wall", C.deep);
        var wi = el("div", "bf-wall-in");
        for (var r = 0; r < 11; r++) {
          var wr = el("div", "bf-wrow");
          for (var c2 = 0; c2 < 9; c2++) wr.appendChild(mark(r % 2 ? M.wordmark : M.pattern, r % 2 ? C.lavender : C.blush, "bf-tile"));
          wi.appendChild(wr);
        }
        wall.appendChild(wi);
        layer("bf-out"); /* fades the wall into the page so the sticky stage never leaves on a hard edge */
        var chrome = el("div", "bf-chrome mono");
        chrome.appendChild(el("span", null, sec.label));
        chrome.appendChild(el("span", "bf-step", "01 / 06"));
        bst.appendChild(chrome);
        s.appendChild(bst);
        cap(sec.caption, s);

      } else if (sec.kind === "before") {
        /* the only pictures there were: the renders, on paper, on repeat */
        s = el("section", "sec-before");
        s.setAttribute("aria-label", sec.body);
        var bh = el("div", "be-head rise");
        bh.appendChild(el("p", "mono be-label", sec.label));
        bh.appendChild(maskWords(el("h2"), sec.title));
        bh.appendChild(el("p", "be-body", sec.body));
        s.appendChild(bh);
        /* each product keeps its true size and stands on the same line */
        var maxH = Math.max.apply(null, sec.images.map(function (k) { return dims(k)[3]; }));
        var mq = marquee(sec.images.map(fullSrc), "mq-renders");
        [].forEach.call(mq.querySelectorAll("img"), function (im, i) {
          im.style.setProperty("--k", (dims(sec.images[i % sec.images.length])[3] / maxH).toFixed(3));
        });
        s.appendChild(mq);
        var bc = el("p", "mono be-count");
        bc.appendChild(el("span", null, "3d renders on white"));
        bc.appendChild(el("span", null, "0 photo shoots"));
        s.appendChild(bc);

      } else if (sec.kind === "room") {
        /* the homepage room, with this client's posts: v3/room.js builds and moves the cards */
        s = el("section", "room sec-room");
        var rst = el("div", "room-stage");
        rst.appendChild(el("div", "room-cam"));
        rst.appendChild(el("p", "room-bio", sec.line));
        s.appendChild(rst);
        rooms.push({ el: s, sec: sec });

      } else if (sec.kind === "carousel") {
        /* one post holds the middle; its slides pass through the frame, the rest wait beside it */
        s = el("section", "sec-carousel" + (reduce ? " is-static" : ""));
        s.style.setProperty("--n", sec.images.length);
        var cst = el("div", "cr-stage");
        var post = igPost(sec.images[0], alt, sec.ig, "(max-width: 700px) 74vw, 440px");
        post.classList.add("cr-post");
        var cm = $(".ig-media", post);
        cm.textContent = "";
        var ctr = el("div", "cr-track");
        sec.images.forEach(function (k, i) {
          var cf = el("figure", "cr-slide");
          var ci = img(k, alt + " (" + (i + 1) + " of " + sec.images.length + ")");
          var cd = dims(k); ci.srcset = thumbSrc(k) + " 720w, " + fullSrc(k) + " " + (cd ? cd[2] : 1080) + "w"; ci.sizes = "(max-width: 700px) 74vw, 440px";
          cf.appendChild(ci); ctr.appendChild(cf);
        });
        cm.appendChild(ctr);
        cm.appendChild(el("span", "cr-pill", "1/" + sec.images.length));
        var dots = el("span", "cr-dots");
        sec.images.forEach(function (_, i) { dots.appendChild(el("i", i ? null : "on")); });
        $(".ig-act", post).appendChild(dots);
        cst.appendChild(post);
        cap(sec.caption, cst);
        s.appendChild(cst);

      } else if (sec.kind === "finale") {
        /* the last picture burns down to the page black: the case is over */
        s = el("section", "sec-finale");
        var fst = el("div", "fin-stage");
        var ff = el("figure"); ff.appendChild(img(sec.image, alt)); fst.appendChild(ff);
        fst.appendChild(burnCanvases());
        if (sec.caption) fst.appendChild(el("p", "mono cap fin-cap", sec.caption));
        var fe = el("div", "fin-end");
        fe.appendChild(el("p", "mono", "end of case"));
        fe.appendChild(el("p", "fin-name", story.client));
        fst.appendChild(fe);
        s.appendChild(fst);

      } else if (sec.kind === "strip") {
        s = el("section", "sec sec-strip");
        var pin = el("div", "strip-pin");
        var track = el("div", "strip-track");
        if (sec.ig) track.classList.add("is-ig");
        sec.images.forEach(function (k) {
          var sf = sec.ig ? igPost(k, alt, sec.ig, "(max-width: 700px) 80vw, 460px") : el("figure");
          if (!sec.ig) sf.appendChild(img(k, alt, true));
          track.appendChild(sf);
        });
        pin.appendChild(track);
        var foot = el("div", "strip-foot");
        foot.appendChild(el("span", "mono strip-count", "01 / " + pad2(sec.images.length)));
        cap(sec.caption, foot);
        pin.appendChild(foot);
        s.appendChild(pin);

      } else if (sec.kind === "wall") {
        /* posts in columns that drift against each other as the page scrolls */
        s = el("section", "sec sec-wall");
        var cols = [0, 1, 2, 3].map(function (i) {
          var c = el("div", "wall-col");
          c.setAttribute("data-speed", [-0.1, 0.07, -0.05, 0.11][i]);
          return c;
        });
        sec.images.forEach(function (k, i) { cols[i % 4].appendChild(igPost(k, alt, sec.ig, "(max-width: 700px) 50vw, 25vw")); });
        var grid = el("div", "wall-grid");
        cols.forEach(function (c) { grid.appendChild(c); });
        s.appendChild(grid);
        cap(sec.caption, s);

      } else if (sec.kind === "cards") {
        /* the brief as three cards side by side: one screen, not three chapters */
        s = el("section", "sec sec-cards");
        var crow = el("div", "cards-row");
        sec.items.forEach(function (it, i) {
          var cd = el("article", "card3 is-" + (it.tone || "custom") + " rise");
          if (it.bg) { cd.style.background = it.bg; cd.style.color = it.ink; }
          cd.style.transitionDelay = (i * 0.12) + "s";
          cd.appendChild(el("p", "mono card3-n", pad2(i + 1) + " / " + pad2(sec.items.length)));
          cd.appendChild(el("h2", null, it.title));
          cd.appendChild(el("p", "card3-body", it.body));
          if (it.stat) {
            var st = el("p", "card3-stat");
            st.appendChild(el("strong", null, it.stat[0])); st.appendChild(el("span", "mono", it.stat[1]));
            cd.appendChild(st);
          }
          if (sec.mark) {
            var wm = el("span", "card3-mark"); wm.style.setProperty("--src", "url(assets/brand/" + sec.mark + ")");
            cd.appendChild(wm);
          }
          crow.appendChild(cd);
        });
        s.appendChild(crow);

      } else if (sec.kind === "mark") {
        /* the symbol builds itself: the bars rise, the footings drop, the word behind changes */
        s = el("section", "sec-mark" + (reduce ? " is-static" : ""));
        var kst = el("div", "mark-stage");
        sec.words.forEach(function (w) { bgWord(w, kst); });
        var kin = el("div", "mark-in"), kfig = el("div", "mark-fig");
        var NS = "http://www.w3.org/2000/svg", sv = document.createElementNS(NS, "svg");
        sv.setAttribute("viewBox", sec.viewBox); sv.setAttribute("role", "img"); sv.setAttribute("aria-label", sec.label);
        [sec.top].concat(sec.feet).forEach(function (d, i) {
          var ph = document.createElementNS(NS, "path");
          ph.setAttribute("d", d); ph.setAttribute("class", i ? "mark-foot" : "mark-top");
          sv.appendChild(ph);
        });
        kfig.appendChild(sv);
        sec.notes.forEach(function (n, i) { kfig.appendChild(el("span", "mono mark-note mark-note-" + (i + 1), n)); });
        kin.appendChild(kfig);
        var kbox = el("div", "mark-copy");
        kbox.appendChild(el("h2", null, sec.title));
        kbox.appendChild(el("p", null, sec.body));
        kin.appendChild(kbox);
        kst.appendChild(kin);
        cap(sec.caption, kst);
        s.appendChild(kst);

      } else if (sec.kind === "lockups") {
        /* the logo set on its two grounds: one half comes down, the other comes up */
        s = el("section", "sec-lock" + (reduce ? " is-static" : ""));
        var kst2 = el("div", "lock-stage");
        sec.sides.forEach(function (sd, i) {
          var pn = el("div", "lock-side lock-" + (i ? "b" : "a"));
          pn.style.background = sd.bg; pn.style.color = sd.ink;
          pn.appendChild(el("p", "mono lock-label", sd.label));
          sd.files.forEach(function (f, j) {
            var lg = el("img", "lock-logo lock-logo-" + (j + 1));
            lg.src = "assets/brand/" + f; lg.alt = sec.alts[j] + ", " + sd.label; lg.decoding = "async";
            pn.appendChild(lg);
          });
          kst2.appendChild(pn);
        });
        cap(sec.caption, kst2);
        s.appendChild(kst2);

      } else if (sec.kind === "palette") {
        /* the colours rise as five columns, the same skyline as the mark */
        s = el("section", "sec-pal" + (reduce ? " is-static" : ""));
        var pst = el("div", "pal-stage");
        bgWord(sec.word, pst);
        var prow = el("div", "pal-row");
        sec.colors.forEach(function (c) {
          var pc2 = el("div", "pal-col");
          pc2.style.background = c.hex; pc2.style.color = c.ink; pc2.style.setProperty("--h", c.h);
          pc2.appendChild(el("strong", null, c.name));
          pc2.appendChild(el("span", "mono", c.hex.toLowerCase()));
          pc2.appendChild(el("span", "pal-use", c.use));
          prow.appendChild(pc2);
        });
        pst.appendChild(prow);
        cap(sec.caption, pst);
        s.appendChild(pst);

      } else if (sec.kind === "laptop") {
        /* the site on a laptop: it lands, the page scrolls inside it, pieces of the page fly past */
        s = el("section", "sec-lap" + (reduce ? " is-static" : ""));
        var lst = el("div", "lap-stage");
        bgWord(sec.word, lst);
        var lap = el("div", "lap"), lid = el("div", "lap-lid"), lbar = el("div", "lap-bar");
        lbar.appendChild(el("i")); lbar.appendChild(el("i")); lbar.appendChild(el("i"));
        lbar.appendChild(el("span", "mono", sec.url));
        lid.appendChild(lbar);
        var lscr = el("div", "lap-screen");
        lscr.appendChild(img(sec.image, alt));
        lid.appendChild(lscr); lap.appendChild(lid); lap.appendChild(el("div", "lap-base"));
        lst.appendChild(lap);
        cap(sec.caption, lst);
        s.appendChild(lst);

      } else if (sec.kind === "mail") {
        /* mail windows arrive one after another, each scrolling its own message */
        s = el("section", "sec-mail" + (reduce ? " is-static" : ""));
        var mst = el("div", "mail-stage");
        bgWord(sec.word, mst);
        sec.images.forEach(function (k, i) {
          var mw = el("figure", "mail-win mail-win-" + (i + 1));
          var mh = el("div", "mail-head");
          var ma = el("span", "mail-av"); ma.style.setProperty("--src", "url(assets/brand/" + sec.avatar + ")");
          mh.appendChild(ma);
          var mt = el("div");
          mt.appendChild(el("p", "mail-from", sec.from));
          mt.appendChild(el("p", "mail-sub", sec.subject));
          mh.appendChild(mt);
          mh.appendChild(el("span", "mono mail-time", sec.labels[i]));
          mw.appendChild(mh);
          var mb = el("div", "mail-body");
          mb.appendChild(img(k, alt + " (" + (i + 1) + " of " + sec.images.length + ")"));
          mw.appendChild(mb);
          mst.appendChild(mw);
        });
        cap(sec.caption, mst);
        s.appendChild(mst);

      } else if (sec.kind === "assemble") {
        /* pieces come in from off the screen and settle into one board */
        s = el("section", "sec-asm" + (reduce ? " is-static" : ""));
        var ast = el("div", "asm-stage");
        if (sec.word) { var aw = el("p", "asm-word", sec.word); aw.setAttribute("aria-hidden", "true"); ast.appendChild(aw); }
        var board = el("div", "asm-board");
        sec.pieces.forEach(function (pc, i) {
          var ap = el("figure", "asm-piece" + (pc.round ? " is-round" : ""));
          var ai = el("img"); ai.src = fullSrc(pc.image); ai.alt = pc.alt; ai.loading = "lazy"; ai.decoding = "async";
          ap.appendChild(ai);
          ["x", "y", "w", "mx", "my", "mw"].forEach(function (p) { ap.style.setProperty("--" + p, pc[p]); });
          ap.style.zIndex = pc.z || (i + 1);
          ap._from = pc.from;
          board.appendChild(ap);
        });
        ast.appendChild(board);
        cap(sec.caption, ast);
        s.appendChild(ast);
      }
      if (s) root.appendChild(s);
    });
    rooms.forEach(function (r) {
      if (!window.createRoom) return;
      // copies: 12, stepped by 7 through 23 posts, so no post shows more than twice
      window.createRoom(r.el, r.sec.images.map(function (k) { return { key: k, acct: r.sec.ig }; }), null, 12);
    });

    /* next case study */
    var nextStory = STORIES.filter(function (x) { return x.id === story.next; })[0];
    if (nextStory) {
      var a = el("a", "next");
      a.href = "case.html?story=" + nextStory.id;
      a.appendChild(img(nextStory.cover.image, ""));
      var card = el("span", "next-card");
      card.appendChild(el("span", "mono", "next case study"));
      card.appendChild(el("strong", null, nextStory.client));
      card.appendChild(el("span", null, nextStory.title));
      a.appendChild(card);
      root.appendChild(a);
    }
  }

  /* --------------------------------------------------------------- menu */
  var lenis = null;

  function menu(current) {
    var m = $("#menu"), open = $("#menu-open"), list = $("#menu-cases");
    STORIES.forEach(function (s) {
      var li = el("li"), a = el("a");
      a.href = "case.html?story=" + s.id;
      if (s.id === current) a.setAttribute("aria-current", "page");
      var t = el("img"); t.src = thumbSrc(s.cover.image); t.alt = ""; t.loading = "lazy";
      var txt = el("div");
      txt.appendChild(el("strong", null, s.client));
      txt.appendChild(el("span", null, s.title));
      a.appendChild(t); a.appendChild(txt);
      li.appendChild(a); list.appendChild(li);
    });

    function set(on) {
      m.classList.toggle("is-open", on);
      if (on) m.removeAttribute("inert"); else m.setAttribute("inert", "");
      open.setAttribute("aria-expanded", String(on));
      if (lenis) { if (on) lenis.stop(); else lenis.start(); }
      document.documentElement.style.overflow = on ? "hidden" : "";
      if (on) setTimeout(function () { $(".menu-close").focus(); }, 60);
      else open.focus();
    }
    open.addEventListener("click", function () { set(true); });
    m.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && m.classList.contains("is-open")) set(false); });
  }

  /* ------------------------------------------------------------- motion */
  function motion() {
    var bar = $("#bar"), menuEl = $("#menu");
    var heroBg = $(".hero-bg"), heroCopy = $(".hero-copy"), shade = $(".hero-shade");
    var wordSets = [].slice.call(document.querySelectorAll(".lit-words"));
    var opens = [].slice.call(document.querySelectorAll("[data-open]"));
    var speeds = [].slice.call(document.querySelectorAll("[data-speed]"));
    var strips = [].slice.call(document.querySelectorAll(".sec-strip"));
    var films = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-bf"));
    var flights = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-flight"));
    var laptops = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-lap"));
    var mails = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-mail"));
    var asms = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-asm"));
    var marks = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-mark"));
    var locks = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-lock"));
    var pals = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-pal"));
    var talls = [].slice.call(document.querySelectorAll(".sec-full.is-tall"));
    var carousels = reduce ? [] : [].slice.call(document.querySelectorAll(".sec-carousel"));
    var vh = innerHeight, vw = innerWidth, lastY = window.scrollY, ticking = false;
    var pinStrips;

    /* burns: hero out, finale out; each draws only while on screen */
    var burns = [];
    function mkBurn(box) {
      if (!box || reduce || !window.createBurn) return null;
      var b = null;
      try { b = window.createBurn($(".burn-tint", box), $(".burn-core", box)); } catch (err) { b = null; }
      if (!b) { box.classList.add("no-burn"); return null; }
      b.box = box; b.p = 0; burns.push(b);
      return b;
    }
    var heroEl = $(".hero"), heroBurn = mkBurn(heroEl);
    if (!heroBurn && heroEl) heroEl.classList.add("no-burn");
    var finale = $(".sec-finale"), finBurn = mkBurn(finale && $(".fin-stage", finale));
    if (burns.length) (function loop(t) {
      burns.forEach(function (b) {
        var r = b.box.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) b.render(b.p, t / 1000, 0);
      });
      requestAnimationFrame(loop);
    })(0);

    /* rise: a plain reveal, once */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    [].forEach.call(document.querySelectorAll(".rise, .blur-in"), function (n) { io.observe(n); });

    function sizeStrips() {
      pinStrips = !reduce && matchMedia("(min-width: 701px)").matches;
      strips.forEach(function (s) {
        var track = $(".strip-track", s);
        s._dist = Math.max(0, track.scrollWidth - vw);
        s.style.height = pinStrips ? (vh + s._dist) + "px" : "";
        if (!pinStrips) track.style.transform = "";
      });
      /* full web pages: the window holds for as long as the page takes to scroll through */
      talls.forEach(function (s) {
        var f = $("figure", s), im = $("img", f);
        s.classList.toggle("is-scroller", !reduce);
        if (reduce) return;
        s._dist = Math.max(0, im.offsetHeight - (f.clientHeight - 30));
        s.style.height = (f.offsetHeight + s._dist * 0.6) + "px";
      });
    }

    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function span(v, a, z) { return clamp((v - a) / (z - a)); }
    function drift(s, q) {            // the word behind a scene grows a little as the scene plays
      var w = s._bw === undefined ? (s._bw = $(".bg-word", s)) : s._bw;
      if (w) w.style.transform = "translate(-50%,-50%) scale(" + (1 + q * 0.3).toFixed(3) + ")";
    }
    function inOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    function frame() {
      ticking = false;
      var y = window.scrollY;

      /* bar: glass once the page is under it, away while reading down */
      bar.classList.toggle("is-glass", y > 24);
      if (y > vh * 0.9 && y > lastY + 2 && !menuEl.classList.contains("is-open")) bar.classList.add("is-away");
      else if (y < lastY - 2 || y <= vh * 0.9) bar.classList.remove("is-away");
      lastY = y;

      if (reduce) return;

      /* cover */
      var p = clamp(y / vh);
      heroBg.style.transform = "translate3d(0," + (p * 28) + "%,0)";
      heroCopy.style.transform = "translate3d(0," + (p * -18) + "vh,0)";
      heroCopy.style.opacity = String(1 - p * 1.4);
      if (heroBurn) heroBurn.p = clamp(y / (vh * 1.1)) * 0.9;
      else shade.style.opacity = String(p * 0.85);

      /* words light between 88% and 38% of the screen */
      wordSets.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var q = clamp((vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.5));
        var ws = n._w || (n._w = n.querySelectorAll(".w"));
        var lit = Math.round(q * ws.length);
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle("on", i < lit);
      });

      /* full-bleed frames open, the picture drifts inside */
      opens.forEach(function (f) {
        var r = f.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        var e = 1 - Math.pow(1 - clamp((vh - r.top) / (vh * 0.75)), 3);
        f.style.clipPath = "inset(" + ((1 - e) * 9).toFixed(2) + "% " + ((1 - e) * 7).toFixed(2) + "% round 6px)";
        var im = f._img || (f._img = f.querySelector("img"));
        var c = (r.top + r.height / 2 - vh / 2) / vh;
        im.style.transform = "translate3d(0," + (c * -7).toFixed(2) + "%,0) scale(1.12)";
      });

      /* pairs and trios at their own speeds */
      speeds.forEach(function (f) {
        var r = f.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var c = r.top + r.height / 2 - vh / 2;
        f.style.transform = "translate3d(0," + (c * +f.getAttribute("data-speed")).toFixed(1) + "px,0)";
      });

      talls.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var f = s._fig || (s._fig = $("figure", s));
        var q = clamp((vh * 0.09 - r.top) / Math.max(1, s.offsetHeight - f.offsetHeight));
        var im = s._img || (s._img = $("img", f));
        im.style.transform = "translate3d(0," + (-q * s._dist).toFixed(1) + "px,0)";
      });

      /* brand film: each beat snaps in fast, with motion blur while it moves */
      films.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var L = s._L || (s._L = {
          wipe: $(".bf-wipe", s), cols: s.querySelectorAll(".bf-col"), lock: $(".bf-lock", s), ghost: $(".bf-ghost", s),
          sels: s.querySelectorAll(".bf-sel"), word: $(".bf-word", s), wordM: $(".bf-word .bf-mark", s),
          second: $(".bf-second", s), secM: $(".bf-second .bf-mark", s), rows: s.querySelectorAll(".bf-row"),
          pal: $(".bf-pal", s), wall: $(".bf-wall", s), wallIn: $(".bf-wall-in", s), wrows: s.querySelectorAll(".bf-wrow"),
          step: $(".bf-step", s), out: $(".bf-out", s), chrome: $(".bf-chrome", s)
        });
        function k(a, b) { var t = clamp((q - a) / (b - a)); return 1 - Math.pow(1 - t, 4); }
        function bl(e, px) { return e > 0 && e < 1 ? "blur(" + ((1 - e) * px).toFixed(1) + "px)" : "none"; }
        var e = k(0, 0.05);
        L.wipe.style.transform = "translate3d(0," + ((1 - e) * 100).toFixed(2) + "%,0)";
        for (var i = 0; i < 3; i++) {
          var ec = k(0.05 + i * 0.022, 0.12 + i * 0.022), dir = i === 1 ? 1 : -1;
          L.cols[i].style.transform = "translate3d(0," + ((1 - ec) * 104 * dir).toFixed(2) + "%,0)";
          L.cols[i].style.filter = bl(ec, 18);
        }
        var eo = k(0.2, 0.27);
        L.lock.style.clipPath = "inset(0 " + ((1 - eo) * 33.34).toFixed(2) + "% 0 " + ((1 - eo) * 33.34).toFixed(2) + "%)";
        L.lock.style.visibility = q < 0.2 ? "hidden" : "visible";
        L.ghost.style.opacity = String(1 - k(0.26, 0.29));
        var el1 = k(0.27, 0.31);
        L.sels[0].firstChild.style.opacity = String(el1);
        L.sels[0].firstChild.style.filter = bl(el1, 16);
        L.sels[0].firstChild.style.transform = "translate3d(0," + ((1 - el1) * 30).toFixed(1) + "px,0)";
        L.sels[0].classList.toggle("on", q > 0.315);
        var ew = k(0.37, 0.41), ewm = k(0.39, 0.45);
        L.word.style.clipPath = "inset(" + ((1 - ew) * 100).toFixed(2) + "% 0 0 0)";
        L.wordM.style.transform = "translate3d(0," + ((1 - ewm) * 60).toFixed(1) + "%,0)";
        L.wordM.style.filter = bl(ewm, 20);
        var es = k(0.48, 0.52), esm = k(0.5, 0.55);
        L.second.style.transform = "translate3d(" + ((1 - es) * 100).toFixed(2) + "%,0,0)";
        L.secM.style.opacity = String(esm);
        L.secM.style.filter = bl(esm, 16);
        L.sels[1].classList.toggle("on", q > 0.555);
        L.pal.style.visibility = q < 0.6 ? "hidden" : "visible";
        for (var j = 0; j < L.rows.length; j++) {
          var er = k(0.6 + j * 0.024, 0.635 + j * 0.024);
          L.rows[j].style.transform = "translate3d(0," + ((1 - er) * 110).toFixed(1) + "%,0)";
          L.rows[j].style.filter = bl(er, 12);
        }
        var ea = k(0.78, 0.81), ez = k(0.8, 0.97);
        L.wall.style.clipPath = "inset(0 0 " + ((1 - ea) * 100).toFixed(2) + "% 0)";
        L.wallIn.style.transform = "scale(" + (3.4 - ez * 2.4).toFixed(3) + ")";
        for (var w = 0; w < L.wrows.length; w++) {
          L.wrows[w].style.transform = "translate3d(" + ((w % 2 ? -1 : 1) * (q - 0.78) * 60).toFixed(2) + "%,0,0)";
        }
        var eout = k(0.86, 0.97);
        L.out.style.opacity = String(eout);
        L.wallIn.style.filter = bl(eout, 14);
        L.chrome.style.opacity = String(1 - eout);
        var stp = "0" + Math.max(1, [0.05, 0.2, 0.37, 0.48, 0.6, 0.78].filter(function (b) { return q >= b; }).length) + " / 06";
        if (L.step.textContent !== stp) L.step.textContent = stp;
      });

      /* finale: hold the last picture, burn it, then say so */
      if (finale) {
        var fr = finale.getBoundingClientRect();
        if (fr.bottom > 0 && fr.top < vh) {
          var fq = clamp(-fr.top / Math.max(1, finale.offsetHeight - vh));
          var fb = clamp((fq - 0.12) / 0.7);
          if (finBurn) finBurn.p = fb * 0.98;
          else { var fim = finale._im || (finale._im = $(".fin-stage img", finale)); fim.style.opacity = String(1 - fb); }
          var fc = finale._c || (finale._c = $(".fin-cap", finale));
          if (fc) fc.style.opacity = String(1 - clamp(fb * 2.5));
          var fe2 = finale._e || (finale._e = $(".fin-end", finale));
          fe2.style.opacity = String(clamp((fq - 0.72) / 0.18));
          fe2.style.transform = "translate3d(0," + ((1 - clamp((fq - 0.72) / 0.22)) * 30).toFixed(1) + "px,0)";
        }
      }

      /* flight: each post leaves the vanishing point, grows past the camera and is gone */
      flights.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var ps = s._p || (s._p = [].slice.call(s.querySelectorAll(".fl-post")));
        var wd = s._w || (s._w = s.querySelectorAll(".fl-words span"));
        var L = 0.3, n = ps.length;
        ps.forEach(function (p, i) {
          var u = (q - (-0.18 + i / (n - 1) * (1 - L + 0.18))) / L;
          if (u <= 0 || u >= 1) { if (p._on) { p.style.opacity = "0"; p._on = false; } return; }
          p._on = true;
          var e = u * u;
          p.style.transform = "translate(-50%,-50%) translate3d(" + (p._dx * e * vw * 0.52).toFixed(1) + "px," + (p._dy * e * vh * 0.62).toFixed(1) + "px,0) scale(" + (0.06 + e * 1.2).toFixed(3) + ")";
          p.style.opacity = String(Math.min(1, u * 5, (1 - u) / 0.12));
          p.style.zIndex = String(10 + Math.round(u * 80));
        });
        var spread = (q * 16).toFixed(2);
        wd[0].style.transform = "translate3d(-" + spread + "vw,0,0)";
        wd[wd.length - 1].style.transform = "translate3d(" + spread + "vw,0,0)";
      });

      /* laptop: lands tilted, the page scrolls inside, crops of the page pass in front and behind */
      laptops.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var L = s._L || (s._L = { lap: $(".lap", s), scr: $(".lap-screen", s), im: $(".lap-screen img", s) });
        var e = 1 - Math.pow(1 - span(q, 0, 0.2), 3), o = span(q, 0.9, 1);
        L.lap.style.transform = "translate3d(0," + ((1 - e) * 70 - o * 12).toFixed(2) + "vh,0) rotateX(" + ((1 - e) * 42).toFixed(2) + "deg) scale(" + (0.72 + e * 0.28 + o * 0.06).toFixed(3) + ")";
        L.lap.style.opacity = String(Math.min(1, e * 3) * (1 - o));
        L.im.style.transform = "translate3d(0," + (-span(q, 0.16, 0.88) * (L.im.offsetHeight - L.scr.offsetHeight)).toFixed(1) + "px,0)";
        drift(s, q);
      });

      /* mark: the bars rise out of the horizon, the footings drop, then the reading changes */
      marks.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var M = s._M || (s._M = { top: $(".mark-top", s), feet: s.querySelectorAll(".mark-foot"), notes: s.querySelectorAll(".mark-note"), copy: $(".mark-copy", s), w: s.querySelectorAll(".bg-word") });
        var e = inOut(span(q, 0.02, 0.36));
        M.top.style.clipPath = "inset(" + ((1 - e) * 100).toFixed(2) + "% 0 0 0)";
        for (var i = 0; i < M.feet.length; i++) {
          var ef = 1 - Math.pow(1 - span(q, 0.34 + i * 0.03, 0.46 + i * 0.03), 3);
          M.feet[i].style.transform = "translate(0," + ((ef - 1) * 14).toFixed(2) + "px)";
          M.feet[i].style.opacity = String(ef);
        }
        var sw = span(q, 0.56, 0.66), sc = " scale(" + (1 + q * 0.25).toFixed(3) + ")";
        M.w[0].style.opacity = String(1 - sw); M.w[1].style.opacity = String(sw);
        M.w[0].style.transform = M.w[1].style.transform = "translate(-50%,-50%)" + sc;
        M.notes[0].style.opacity = String(span(q, 0.28, 0.36) * (1 - sw));
        M.notes[1].style.opacity = String(span(q, 0.64, 0.72));
        var ec = span(q, 0.44, 0.58);
        M.copy.style.opacity = String(ec);
        M.copy.style.transform = "translate3d(0," + ((1 - ec) * 30).toFixed(1) + "px,0)";
      });

      /* lockups: the light half comes down, the dark half comes up, the logos follow */
      locks.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var K = s._K || (s._K = { a: $(".lock-a", s), b: $(".lock-b", s), la: $(".lock-a", s).querySelectorAll(".lock-logo"), lb: $(".lock-b", s).querySelectorAll(".lock-logo") });
        var e = 1 - Math.pow(1 - span(q, 0, 0.24), 4);
        K.a.style.transform = "translate3d(0," + ((e - 1) * 100).toFixed(2) + "%,0)";
        K.b.style.transform = "translate3d(0," + ((1 - e) * 100).toFixed(2) + "%,0)";
        [K.la, K.lb].forEach(function (set, side) {
          for (var j = 0; j < set.length; j++) {
            var el2 = 1 - Math.pow(1 - span(q, 0.22 + j * 0.14 + side * 0.05, 0.4 + j * 0.14 + side * 0.05), 3);
            set[j].style.opacity = String(el2);
            set[j].style.transform = "translate3d(" + ((side ? 1 : -1) * (1 - el2) * 60).toFixed(1) + "px,0,0)";
            set[j].style.filter = el2 > 0 && el2 < 1 ? "blur(" + ((1 - el2) * 10).toFixed(1) + "px)" : "none";
          }
        });
      });

      /* palette: five columns rise from the middle out, like the bars of the mark */
      pals.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var C = s._C || (s._C = [].slice.call(s.querySelectorAll(".pal-col")));
        C.forEach(function (c, i) {
          var d = Math.abs(i - (C.length - 1) / 2), e = 1 - Math.pow(1 - span(q, 0.04 + d * 0.1, 0.38 + d * 0.1), 4);
          c.style.transform = "translate3d(0," + ((1 - e) * 101).toFixed(2) + "%,0)";
        });
        drift(s, q);
      });

      /* mail: three windows fan in, then each message scrolls at its own pace */
      mails.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var W = s._W || (s._W = [].slice.call(s.querySelectorAll(".mail-win")));
        W.forEach(function (w, i) {
          var e = 1 - Math.pow(1 - span(q, i * 0.07, 0.24 + i * 0.07), 3), o = span(q, 0.9, 1), side = i - 1;
          w.style.transform = "translate3d(" + (side * (1 - e) * 30).toFixed(2) + "vw," + ((1 - e) * 95 - o * (14 + i * 6)).toFixed(2) + "vh,0) rotate(" + (side * (1 - e) * 14).toFixed(2) + "deg)";
          w.style.opacity = String(1 - o);
          var im = w._im || (w._im = $(".mail-body img", w)), body = w._b || (w._b = $(".mail-body", w));
          im.style.transform = "translate3d(0," + (-span(q, 0.2 + i * 0.06, 0.8 + i * 0.04) * Math.max(0, im.offsetHeight - body.offsetHeight)).toFixed(1) + "px,0)";
        });
        drift(s, q);
      });

      /* assemble: each piece flies in from its own corner and lands on the board */
      asms.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var P = s._P || (s._P = [].slice.call(s.querySelectorAll(".asm-piece")));
        P.forEach(function (p, i) {
          var e = 1 - Math.pow(1 - span(q, 0.04 + i * 0.09, 0.3 + i * 0.09), 4), f = p._from, o = span(q, 0.88, 1);
          p.style.transform = "translate3d(" + (f[0] * (1 - e)).toFixed(2) + "vw," + (f[1] * (1 - e) - o * (6 + i * 4)).toFixed(2) + "vh,0) rotate(" + (f[2] * (1 - e)).toFixed(2) + "deg) scale(" + (1.5 - e * 0.5).toFixed(3) + ")";
          p.style.opacity = String(Math.min(1, e * 4));
          p.style.filter = e > 0 && e < 1 ? "blur(" + ((1 - e) * 14).toFixed(1) + "px)" : "none";
        });
        var wd = s._wd || (s._wd = $(".asm-word", s));
        if (wd) wd.style.transform = "translate(-50%,-50%) scale(" + (1 + q * 0.3).toFixed(3) + ")";
      });

      /* carousel: hold on a slide, slide to the next, hold again */
      carousels.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s.offsetHeight - vh));
        var C = s._C || (s._C = { track: $(".cr-track", s), slides: [].slice.call(s.querySelectorAll(".cr-slide")),
          dots: s.querySelectorAll(".cr-dots i"), pill: $(".cr-pill", s), media: $(".ig-media", s) });
        if (!s._step) s._step = C.media.offsetWidth + parseFloat(getComputedStyle(C.track).columnGap || 0);
        var n = C.slides.length, seg = q * (n - 1), i0 = Math.min(n - 1, Math.floor(seg));
        var x = i0 + inOut(span(seg - i0, 0.3, 0.75));
        C.track.style.transform = "translate3d(" + (-x * s._step).toFixed(1) + "px,0,0)";
        C.slides.forEach(function (f, i) {
          var d = Math.min(1, Math.abs(i - x));
          f.style.opacity = (1 - d * 0.6).toFixed(3);
          f.style.transform = "scale(" + (1 - d * 0.07).toFixed(4) + ")";
        });
        var at = Math.round(x);
        if (C.at !== at) {
          C.at = at;
          C.pill.textContent = (at + 1) + "/" + n;
          for (var k = 0; k < C.dots.length; k++) C.dots[k].className = k === at ? "on" : "";
        }
      });

      /* feeds slide sideways while the section is pinned */
      if (pinStrips) strips.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var q = clamp(-r.top / Math.max(1, s._dist));
        $(".strip-track", s).style.transform = "translate3d(" + (-q * s._dist).toFixed(1) + "px,0,0)";
        var figs = s._f || (s._f = s.querySelectorAll("figure"));
        var label = pad2(1 + Math.round(q * (figs.length - 1))) + " / " + pad2(figs.length);
        var cnt = s._c || (s._c = $(".strip-count", s));
        if (cnt.textContent !== label) cnt.textContent = label;
      });
    }

    function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", function () { vh = innerHeight; vw = innerWidth; sizeStrips(); carousels.forEach(function (c) { c._step = 0; }); burns.forEach(function (b) { b.resize(); }); request(); });
    /* strip widths depend on the pictures, so measure again as each arrives */
    [].forEach.call(document.querySelectorAll(".strip-track img, .is-tall img"), function (i) {
      i.addEventListener("load", function () { sizeStrips(); request(); });
    });
    /* when feeds are swiped by hand, the counter follows the swipe */
    strips.forEach(function (s) {
      var track = $(".strip-track", s), cnt = $(".strip-count", s), figs = s.querySelectorAll("figure");
      track.addEventListener("scroll", function () {
        var max = track.scrollWidth - track.clientWidth;
        var q = max > 0 ? track.scrollLeft / max : 0;
        cnt.textContent = pad2(1 + Math.round(q * (figs.length - 1))) + " / " + pad2(figs.length);
      }, { passive: true });
    });
    sizeStrips();
    frame();
  }

  /* --------------------------------------------------------------- boot */
  $(".foot-name").textContent = "© " + new Date().getFullYear() + " " + SITE.name;

  /* Case studies that used to live here. Their links are out in the world. */
  var RETIRED = { "rove": "rove-campaigns" };
  STORIES_ALL.forEach(function (s) { if (s.paused) RETIRED[s.id] = s.projects[0]; });

  var id = new URLSearchParams(location.search).get("story");
  var story = STORIES.filter(function (s) { return s.id === id; })[0];

  if (story) {
    render(story);
    if (window.Lenis && !reduce) {
      lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
    menu(story.id);
    motion();
    var cover = $(".hero-bg img"), done = false;
    var ready = function () {
      if (done) return; done = true;
      setTimeout(function () { $(".hero").classList.add("is-ready"); }, 30);   // not rAF: it stalls in background tabs
    };
    if (cover.complete) ready(); else { cover.addEventListener("load", ready); cover.addEventListener("error", ready); }
    setTimeout(ready, 1800);           // never leave the title hidden behind a slow image
    $("[data-top]").addEventListener("click", function (e) {
      e.preventDefault();
      if (lenis) lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  } else if (RETIRED[id]) {
    location.replace("work.html#" + RETIRED[id]);
  } else if (typeof PROJECTS !== "undefined" && PROJECTS.some(function (p) { return p.id === id; })) {
    location.replace("work.html#" + id);
  } else {
    menu(null);
    $(".case-missing").hidden = false;
  }
})();
