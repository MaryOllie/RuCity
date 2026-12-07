/* ==========================================================================
   RuCity website — behaviour (plain JavaScript, no dependencies, no build step)
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.RUCITY || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 1. Apply links from config.js ---------- */
  function applyLink(el, url) {
    if (!url) return;
    el.setAttribute("href", url);
    if (/^https?:\/\//i.test(url)) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  }
  $$("[data-link]").forEach(function (el) {
    applyLink(el, (CFG.links || {})[el.getAttribute("data-link")]);
  });
  $$("[data-social]").forEach(function (el) {
    applyLink(el, (CFG.socials || {})[el.getAttribute("data-social")]);
  });

  /* ---------- 2. Mobile menu ---------- */
  var menuBtn = $("#menu-btn");
  var mobileNav = $("#mobile-nav");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.hidden = !open;
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    $$("a", mobileNav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---------- 3. Hero parallax (layers move at different speeds) ---------- */
  var layers = $$("[data-parallax]");
  var hero = $("#top");
  var ticking = false;
  function updateParallax() {
    ticking = false;
    var limit = hero ? hero.offsetHeight : 900;
    var y = Math.min(window.pageYOffset, limit);
    layers.forEach(function (el) {
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
      el.style.transform = "translate3d(0," + (y * speed).toFixed(1) + "px,0)";
    });
  }
  if (layers.length && !reduceMotion) {
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateParallax); }
    }, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
  }

  /* ---------- 4. Scroll reveals + paint splatters pop in ---------- */
  var revealEls = $$(".rv, .sp");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 5. In-game scenes gallery ---------- */
  var stage = $("#scene-stage");
  var thumbs = $("#scene-thumbs");
  var countEl = $("#scene-count");
  var scenes = CFG.scenes || [];
  var sceneIndex = 0;

  function renderScene() {
    if (!stage || !scenes.length) return;
    var s = scenes[sceneIndex];
    stage.innerHTML = "";
    if (s.src) {
      var img = document.createElement("img");
      img.src = s.src; img.alt = s.alt || "";
      stage.appendChild(img);
    } else {
      var span = document.createElement("span");
      span.textContent = "In-game screenshot " + (sceneIndex + 1) + " · 16:9";
      stage.appendChild(span);
    }
    countEl.textContent = (sceneIndex + 1) + " / " + scenes.length;
    $$(".thumb", thumbs).forEach(function (t, i) { t.setAttribute("aria-current", i === sceneIndex ? "true" : "false"); });
  }
  function buildThumbs() {
    if (!thumbs) return;
    thumbs.innerHTML = "";
    scenes.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "thumb ph";
      b.setAttribute("aria-label", "Show scene " + (i + 1));
      if (s.src) {
        var im = document.createElement("img"); im.src = s.src; im.alt = ""; im.loading = "lazy";
        b.appendChild(im);
      } else { b.textContent = "Scene " + (i + 1); }
      b.addEventListener("click", function () { sceneIndex = i; renderScene(); });
      thumbs.appendChild(b);
    });
  }
  function stepScene(d) { sceneIndex = (sceneIndex + d + scenes.length) % scenes.length; renderScene(); }
  if (stage) {
    buildThumbs(); renderScene();
    $("#scene-prev").addEventListener("click", function () { stepScene(-1); });
    $("#scene-next").addEventListener("click", function () { stepScene(1); });
    $("#scene-viewer").addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") stepScene(-1);
      if (e.key === "ArrowRight") stepScene(1);
    });
  }

  /* ---------- 6. Character sheets (tabs) ---------- */
  var tabs = $$(".char-tab");
  var panels = $$(".char-panel");
  function selectChar(i, focus) {
    i = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, n) {
      var on = n === i;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, n) {
      var on = n === i;
      p.hidden = !on;
      p.classList.remove("swap");
      if (on && !reduceMotion) { void p.offsetWidth; p.classList.add("swap"); }
    });
    if (focus) tabs[i].focus();
  }
  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { selectChar(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); selectChar(i + 1, true); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); selectChar(i - 1, true); }
        if (e.key === "Home") { e.preventDefault(); selectChar(0, true); }
        if (e.key === "End") { e.preventDefault(); selectChar(tabs.length - 1, true); }
      });
    });
    $$("[data-char-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = tabs.findIndex(function (t) { return t.getAttribute("aria-selected") === "true"; });
        selectChar(cur + parseInt(b.getAttribute("data-char-step"), 10));
      });
    });
    selectChar(0);
  }

  /* ---------- 7. Trailer ---------- */
  var box = $("#video-box");
  var cover = $("#video-cover");
  var playBtn = $("#play-btn");
  var tr = CFG.trailer || {};
  if (box && cover && playBtn) {
    if (tr.poster) {
      var p = document.createElement("img");
      p.className = "video-poster"; p.src = tr.poster; p.alt = "";
      box.insertBefore(p, cover);
    }
    var closeBtn = document.createElement("button");
    closeBtn.type = "button"; closeBtn.className = "round-btn"; closeBtn.setAttribute("aria-label", "Close video");
    closeBtn.style.cssText = "position:absolute;top:12px;right:12px;z-index:3;background:#0B0B0B";
    closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5F5F5" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var live = null;
    function stopVideo() {
      if (live) { live.remove(); live = null; }
      closeBtn.remove();
      cover.hidden = false;
      playBtn.focus();
    }
    closeBtn.addEventListener("click", stopVideo);
    playBtn.addEventListener("click", function () {
      if (tr.youtubeId) {
        live = document.createElement("iframe");
        live.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(tr.youtubeId) + "?autoplay=1&rel=0&modestbranding=1";
        live.title = "RuCity gameplay trailer";
        live.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        live.allowFullscreen = true;
      } else if (tr.videoUrl) {
        live = document.createElement("video");
        live.src = tr.videoUrl; live.controls = true; live.autoplay = true; live.playsInline = true;
        if (tr.poster) live.poster = tr.poster;
      } else {
        live = document.createElement("div");
        live.className = "video-msg";
        live.innerHTML = "<span>Trailer not added yet.</span><span>Open <code>js/config.js</code> and set <code>trailer.youtubeId</code> or <code>trailer.videoUrl</code>.</span>";
      }
      cover.hidden = true;
      box.appendChild(live);
      box.appendChild(closeBtn);
      closeBtn.focus();
    });
  }

  /* ---------- 8. Media filter ---------- */
  var filterTabs = $$(".filter");
  var cards = $$("#media-grid .card");
  var MAX_CARDS = 6;
  function applyFilter(kind) {
    var shown = 0;
    cards.forEach(function (c) {
      var match = kind === "All" || c.getAttribute("data-kind") === kind;
      var show = match && shown < MAX_CARDS;
      c.hidden = !show;
      if (show) {
        var tag = $(".tag", c);
        tag.classList.toggle("tag--y", shown % 2 === 0);
        tag.classList.toggle("tag--m", shown % 2 === 1);
        shown++;
      }
    });
  }
  if (filterTabs.length) {
    filterTabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        filterTabs.forEach(function (o) { o.setAttribute("aria-selected", o === t ? "true" : "false"); });
        applyFilter(t.getAttribute("data-kind"));
      });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = (i + 1) % filterTabs.length;
        if (e.key === "ArrowLeft") n = (i - 1 + filterTabs.length) % filterTabs.length;
        if (n !== null) { e.preventDefault(); filterTabs[n].focus(); filterTabs[n].click(); }
      });
    });
    applyFilter("All");
  }

  /* ---------- 9. Footer year ---------- */
  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
