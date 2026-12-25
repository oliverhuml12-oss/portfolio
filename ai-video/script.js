/* =========================================================
   CONFIG — swap in real files when they're ready
   ========================================================= */

// Hero reel (vertical videos only). Plays in this order and loops; each video moves on to the
// next when it ends. The arrows still go back and forth.
//   src / srcMobile – files WITH audio (desktop / phone)
//   aspect          – width / height of the video; the frame animates to this shape
//   poster          – first frame; backdrop – small blurred image (fallback fill while resizing)
const HERO_VIDEOS = [
  { label: "Men's jewellery – New Year ad set", aspect: 9 / 16, src: "/ai-video/assets/videos/hero-vacier.mp4", srcMobile: "/ai-video/assets/videos/hero-vacier-m.mp4",
    poster: "/ai-video/assets/videos/hero-vacier.jpg",    backdrop: "/ai-video/assets/videos/hero-vacier-blur.jpg" },
  { label: "Handbag brand – city ad set", aspect: 9 / 16, src: "/ai-video/assets/videos/hero-handbag.mp4", srcMobile: "/ai-video/assets/videos/hero-handbag-m.mp4",
    poster: "/ai-video/assets/videos/hero-handbag.jpg",   backdrop: "/ai-video/assets/videos/hero-handbag-blur.jpg" },
  { label: "Ecom watch store – launch campaign", aspect: 9 / 16, src: "/ai-video/assets/videos/hero-cascalia.mp4", srcMobile: "/ai-video/assets/videos/hero-cascalia-m.mp4",
    poster: "/ai-video/assets/videos/hero-cascalia.jpg",  backdrop: "/ai-video/assets/videos/hero-cascalia-blur.jpg" },
  { label: "Courier app – recruitment ad set", aspect: 3 / 4, src: "/ai-video/assets/videos/hero-pedl.mp4", srcMobile: "/ai-video/assets/videos/hero-pedl-m.mp4",
    poster: "/ai-video/assets/videos/hero-pedl.jpg",      backdrop: "/ai-video/assets/videos/hero-pedl-blur.jpg" },
  { label: "Driving school",   aspect: 3 / 4,  src: "/ai-video/assets/videos/hero-autoskola.mp4", srcMobile: "/ai-video/assets/videos/hero-autoskola-m.mp4",
    poster: "/ai-video/assets/videos/hero-autoskola.jpg", backdrop: "/ai-video/assets/videos/hero-autoskola-blur.jpg" },
];
// Which one plays first (index in HERO_VIDEOS)
const HERO_START_DESKTOP = 0; // jewellery brand
const HERO_START_MOBILE = 0;  // jewellery brand

// Phone hero: one muted clip fills the first screen behind the text, on a loop.
const HERO_VIDEO_MOBILE = { src: "/ai-video/assets/videos/compilation-hero-m.mp4", poster: "/ai-video/assets/videos/compilation.jpg" };

// Past ads shown in the moving strips (3:4 portrait, short muted loops).
//   src       – desktop file (480×640)
//   srcMobile – smaller file for phones (360×480); falls back to src
//   poster    – still frame shown until the video starts
//   wide      – true for 16:9 ads: tile keeps the same height, gets wider
// Current files are PLACEHOLDER loops made from Unsplash photos (see assets/videos/CREDITS.md).
// v = version tag; bump it when you replace a file with the same name (busts browser caches)
const real = (name, v) => { const q = v ? `?v=${v}` : ""; return { src: `/ai-video/assets/videos/${name}.mp4${q}`, srcMobile: `/ai-video/assets/videos/${name}-m.mp4${q}`, poster: `/ai-video/assets/videos/${name}.jpg${q}` }; };
const ADS = [
  { label: "Men's jewellery", ...real("vacier") },    // real ad (9:16, cropped to the tile shape)
  { label: "Handbag brand",       ...real("handbag") },   // real ad (9:16, cropped to the tile shape)
  { label: "Ecom watch store",    ...real("cascalia") },  // real ad (9:16, cropped to the tile shape)
  { label: "Candle brand",        ...real("candle-1") },  // real ad
  { label: "Driving school", ...real("autoskola") },       // real ad
  { label: "Craft brewery",       ...real("pivo", 3), wide: true }, // real ad, 16:9 → wide tile
  { label: "Courier app",         ...real("pedl") },       // real ad
  { label: "Candle brand – scents", ...real("candle-2") },  // real ad
];


// ---------- Case files (lower part of the page) ----------
// One entry per campaign. Cards show `loop` (muted); the opened case plays `film` (whole frame,
// never cropped, shaped by `aspect`; tap it for sound) and shows up to 5 `stills` in a staggered collage.
// Names are generic on purpose (no client brand names on the site).
// PLACEHOLDER COPY: taglines and briefs are drafts. Replace them with the real story.
const CASE_STUDIES = [
  { name: "Men's jewellery", ref: "/ai-video/assets/cases/ref/vacier-ref.jpg", refAlt: "Working reference: ring and cuff bracelet on the hand, front and back", refNote: "Built from those photos to keep every piece exact on the model and in every scene.", photos: [["/ai-video/assets/cases/photos/vacier-ring.jpg", "Ring, product photo"], ["/ai-video/assets/cases/photos/vacier-cuff.jpg", "Cuff bracelet, product photo"], ["/ai-video/assets/cases/photos/vacier-chain.jpg", "Chain bracelet, product photo"]], aspect: 9 / 16, backdrop: "/ai-video/assets/videos/hero-vacier-blur.jpg",
    loop: "/ai-video/assets/videos/vacier.mp4", loopMobile: "/ai-video/assets/videos/vacier-m.mp4",
    film: "/ai-video/assets/videos/hero-vacier.mp4", filmMobile: "/ai-video/assets/videos/hero-vacier-m.mp4", poster: "/ai-video/assets/videos/hero-vacier.jpg",
    tag: "A New Year's ad set for men's jewellery.",
    brief: "<b>The brief:</b> a New Year's sale ad set for a brand selling men's jewellery. Announce the sale without making the pieces feel discounted. <b>Compared to a shoot:</b> a beach at golden hour, a model, a drone and a camera crew would normally take a full production day and budget. None of it was booked here.",
    stills: [1, 2, 3, 4, 5].map((i) => `/ai-video/assets/cases/vacier-${i}.jpg?v=3`) },
  { name: "Handbag brand", ref: "/ai-video/assets/cases/ref/handbag-ref.jpg", refAlt: "Working reference: leather tote from the front, the side and close up", refNote: "Working sheet for the campaign, so the bag stays the same in every shot: shape, stitching, logo.", aspect: 9 / 16, backdrop: "/ai-video/assets/videos/hero-handbag-blur.jpg",
    loop: "/ai-video/assets/videos/handbag.mp4", loopMobile: "/ai-video/assets/videos/handbag-m.mp4",
    film: "/ai-video/assets/videos/hero-handbag.mp4", filmMobile: "/ai-video/assets/videos/hero-handbag-m.mp4", poster: "/ai-video/assets/videos/hero-handbag.jpg",
    tag: "A city ad set for a leather handbag.",
    brief: "<b>The brief:</b> a campaign for a brand selling leather handbags. Show the bag as part of a confident city life, not as a product on a table. <b>Compared to a shoot:</b> a boutique, city streets, a café, a model, styling and a crew for the day. That is the kind of production this ad set skipped entirely.",
    stills: [1, 2, 3, 4, 5].map((i) => `/ai-video/assets/cases/handbag-${i}.jpg?v=2`) },
  { name: "Ecom watch store", ref: "/ai-video/assets/cases/ref/cascalia-ref.jpg", refAlt: "Working reference: the watch on the wrist, front and back", refNote: "Built from those photos to keep the watch exact on the wrist and in every scene.", photos: [["/ai-video/assets/cases/photos/cascalia-front.jpg", "Watch front, product photo"], ["/ai-video/assets/cases/photos/cascalia-back.jpg", "Watch back, product photo"]], aspect: 9 / 16, backdrop: "/ai-video/assets/videos/hero-cascalia-blur.jpg",
    loop: "/ai-video/assets/videos/cascalia.mp4", loopMobile: "/ai-video/assets/videos/cascalia-m.mp4",
    film: "/ai-video/assets/videos/hero-cascalia.mp4", filmMobile: "/ai-video/assets/videos/hero-cascalia-m.mp4", poster: "/ai-video/assets/videos/hero-cascalia.jpg",
    tag: "A launch campaign with quiet luxury.",
    brief: "<b>The brief:</b> a launch campaign for an online watch store that wanted to feel heritage-old. <b>Compared to a shoot:</b> a classic car, a London street, a model and a crew would mean hire fees, permits and travel. The ad set got the same look without any of them.",
    stills: [1, 2, 3, 4, 5].map((i) => `/ai-video/assets/cases/cascalia-${i}.jpg?v=4`) },
];

/* ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isSmall = window.matchMedia("(max-width: 820px)").matches;
// "lite" = phones/tablets: set by the inline script in <head>
const isLite = document.documentElement.classList.contains("lite");
// phone layout (D): big headline + one strip in the first screen, case studies after the info boxes
const phoneLayout = window.matchMedia("(max-width: 820px)").matches;
// phones: no big video player — the "Selected work" case studies take its place (after the info boxes)
if (phoneLayout) {
  const slot = document.getElementById("reel");
  const cases = document.getElementById("cases");
  const frameEl = document.getElementById("heroVideo");
  if (frameEl) frameEl.remove();                 // no big player on phones
  if (slot && cases) slot.replaceWith(cases);
  const work = document.querySelector('.hero-cta a[href="#work"]');
  if (work) work.setAttribute("href", "#cases");
  const strips = document.querySelector(".hero-strips");
  if (strips) strips.remove();                   // no moving strip on phones any more
  heroBackground();
}

// Phones: the compilation clip fills the first screen behind the text,
// muted and looping. No arrows, progress bars or sound. Pauses off screen.
function heroBackground() {
  const hero = document.getElementById("top");
  if (!hero) return;
  const bg = document.createElement("div");
  bg.className = "hero-bg";
  bg.setAttribute("aria-hidden", "true");
  const v = document.createElement("video");
  v.muted = true; v.setAttribute("muted", "");
  v.playsInline = true; v.setAttribute("playsinline", "");
  v.loop = true; v.autoplay = !reduceMotion;
  v.disablePictureInPicture = true;
  v.preload = "auto";
  v.poster = HERO_VIDEO_MOBILE.poster;
  v.src = HERO_VIDEO_MOBILE.src;
  bg.appendChild(v);
  hero.prepend(bg);
  const play = () => { if (!reduceMotion) { const p = v.play(); if (p) p.catch(() => {}); } };
  play();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else v.pause(); }, { threshold: 0.1 }).observe(bg);
  }
}

// Older Safari (< 14) only has addListener on media queries
const onMedia = (mq, fn) => (mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn));

/* ---------- Grainy lights ----------
   Painted ONCE into a single canvas (radial gradients + baked-in grain),
   then it's just a static image while you scroll. Repainted only when the
   page width changes (rotation, resize). */
const page = document.querySelector(".page");
const lightsCanvas = document.querySelector(".lights");

function paintLights() {
  const W = page.clientWidth;
  const H = page.scrollHeight;
  // keep the canvas well under mobile GPU/canvas limits (iOS: ~16.7M px)
  const maxPx = isSmall ? 3e6 : 8e6;
  const scale = Math.min(1, Math.sqrt(maxPx / (W * H)));
  const cw = Math.round(W * scale), ch = Math.round(H * scale);
  lightsCanvas.width = cw;
  lightsCanvas.height = ch;
  lightsCanvas.style.height = H + "px";
  const ctx = lightsCanvas.getContext("2d");
  ctx.clearRect(0, 0, cw, ch);
  ctx.globalCompositeOperation = "lighter";

  const top = (id) => { const el = document.getElementById(id); return el ? el.offsetTop : 0; };
  const height = (id) => { const el = document.getElementById(id); return el ? el.offsetHeight : 0; };
  const R = Math.min(Math.max(W * 0.42, 300), 620);
  const lights = [
    // [x, y, radius, rgb, strength]  (lime #E1FC5A, matching the Instagram; olive for the deep light)
    [W * 0.06, top("top") + 40,                        R * 1.05, [225, 252, 90], 0.24],
    [W * 0.98, top("top") + height("top") * 0.62,      R,        [225, 252, 90], 0.12],
    [W * 0.86, top(phoneLayout ? "cases" : "work") + height(phoneLayout ? "cases" : "work") * 0.35, R * 0.9,  [225, 252, 90], 0.18],
    [W * 0.14, top(phoneLayout ? "cases" : "work") + height(phoneLayout ? "cases" : "work") * 0.95, R * 0.85, [120, 140, 24], 0.34],
    [W * 0.5,  top("contact") - 180,                   R * 0.8,  [225, 252, 90], 0.1],
    [W * 0.55, top("contact") + height("contact") * 0.4, R * 1.1, [225, 252, 90], 0.12],
  ];
  for (const [x, y, r, [cr, cg, cb], a] of lights) {
    const g = ctx.createRadialGradient(x * scale, y * scale, 0, x * scale, y * scale, r * scale);
    g.addColorStop(0, `rgba(${cr},${cg},${cb},${a})`);
    g.addColorStop(0.35, `rgba(${cr},${cg},${cb},${a * 0.55})`);
    g.addColorStop(0.7, `rgba(${cr},${cg},${cb},${a * 0.15})`);
    g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);
  }

  // bake in a subtle grain: scatter each pixel's brightness a little
  // (gentler on phones, where one canvas pixel covers 2-3 screen pixels)
  const amount = isSmall ? 0.22 : 0.32;
  const img = ctx.getImageData(0, 0, cw, ch);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    const n = 1 - amount + Math.random() * amount * 2;
    d[i + 3] = Math.min(255, d[i + 3] * n);
  }
  ctx.putImageData(img, 0, 0);
}

let lastW = 0, lastH = 0, paintTimer;
function schedulePaint() {
  clearTimeout(paintTimer);
  paintTimer = setTimeout(() => {
    const W = page.clientWidth, H = page.scrollHeight;
    // ignore the small height changes from mobile URL bars appearing/disappearing
    if (W === lastW && Math.abs(H - lastH) < 150) return;
    lastW = W; lastH = H;
    paintLights();
  }, 150);
}

// ---------- Hero video reel ----------
// Autoplays on load. We try WITH sound first; browsers usually block that until the
// visitor interacts, so it falls back to muted. The bottom-right button toggles sound,
// and the visitor's first click/tap/key anywhere turns sound on (unless they muted it).
// Videos play in sequence (next one starts when the current one ends) and loop;
// arrows switch manually. The sound setting carries over.
(function hero() {
  const v = document.getElementById("heroPlayer");
  const btn = document.getElementById("soundBtn");
  const backdrop = document.getElementById("heroBackdrop");
  const prev = document.getElementById("heroPrev");
  const next = document.getElementById("heroNext");
  if (!v || !btn || !HERO_VIDEOS.length) return;
  const phone = window.matchMedia("(max-width: 820px)").matches;
  let idx = Math.min(phone ? HERO_START_MOBILE : HERO_START_DESKTOP, HERO_VIDEOS.length - 1);
  let userMuted = false, wantSound = false, inView = true;

  const frame = document.getElementById("heroVideo");
  const heroSec = document.getElementById("top");
  let aspect = HERO_VIDEOS[idx].aspect || 3 / 4;

  // Size the frame to the video's shape, as big as fits (max 1120px wide, within the first screen).
  // Width/height are px values so the change animates smoothly in every browser.
  function fit(animate) {
    const vh = window.innerHeight;
    let h;
    if (phone) {
      // its own section: full column width, but never taller than ~85% of the screen
      const maxW = frame.parentElement.clientWidth;
      h = Math.min(maxW / aspect, vh * 0.85, 700);
    } else {
      const cs = getComputedStyle(heroSec);
      const pad = parseFloat(cs.paddingTop);
      h = Math.min(720, vh - pad - 64);
      // leave the text column at least ~45% of the row
      const maxW = heroSec.clientWidth * 0.5;
      h = Math.min(h, maxW / aspect);
    }
    const w = h * aspect;
    if (!animate) frame.classList.add("no-anim");
    frame.style.width = Math.round(w) + "px";
    frame.style.height = Math.round(h) + "px";
    if (!animate) { frame.offsetWidth; frame.classList.remove("no-anim"); }
  }
  fit(false);
  let fitTimer;
  window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(() => fit(false), 100); });

  const render = () => {
    const on = !v.muted && !v.paused;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Mute" : "Turn sound on");
  };
  const playMuted = () => { v.muted = true; wantSound = false; const p = v.play(); if (p) p.catch(() => {}); render(); };
  const playWithSound = () => {
    v.muted = false; wantSound = true;
    const p = v.play();
    if (p) p.then(render).catch(playMuted); else render();
  };
  const start = () => (wantSound ? playWithSound() : playMuted());

  function load(i, animate) {
    idx = (i + HERO_VIDEOS.length) % HERO_VIDEOS.length;
    const item = HERO_VIDEOS[idx];
    if (item.aspect && item.aspect !== aspect) { aspect = item.aspect; fit(animate); }
    const swap = () => {
      v.poster = item.poster || "";
      v.src = (phone && item.srcMobile) || item.src;
      backdrop.src = item.backdrop || item.poster || "";
      v.setAttribute("aria-label", item.label || "Featured ad");
      if (typeof drawBars === "function") drawBars();
      if (inView && !reduceMotion) start();
      const show = () => { v.classList.remove("is-switching"); v.removeEventListener("loadeddata", show); };
      v.addEventListener("loadeddata", show);
      setTimeout(show, 600); // never stay hidden
    };
    if (animate) { v.classList.add("is-switching"); setTimeout(swap, 180); } else swap();
  }

  // story-style progress lines across the top: one per video, the current one fills left → right
  const bars = document.createElement("div");
  bars.className = "reel-bars";
  bars.innerHTML = HERO_VIDEOS.map((it, k) => `<button type="button" class="reel-bar" aria-label="Play ${it.label}"><i></i></button>`).join("");
  frame.appendChild(bars);
  const fills = [...bars.querySelectorAll("i")];
  bars.querySelectorAll(".reel-bar").forEach((b, k) => b.addEventListener("click", (e) => { e.stopPropagation(); if (k !== idx) load(k, true); }));
  let barRaf = 0;
  const drawBars = () => {
    const p = v.duration ? Math.min(v.currentTime / v.duration, 1) : 0;
    fills.forEach((f, k) => { f.style.transform = `scaleX(${k < idx ? 1 : k === idx ? p : 0})`; });
    barRaf = !v.paused ? requestAnimationFrame(drawBars) : 0;
  };
  ["play", "seeked", "loadeddata", "pause"].forEach((ev) => v.addEventListener(ev, () => { cancelAnimationFrame(barRaf); drawBars(); }));

  if (HERO_VIDEOS.length < 2) { prev.hidden = true; next.hidden = true; v.loop = true; bars.hidden = true; }
  else {
    v.loop = false;
    v.addEventListener("ended", () => load(idx + 1, true));   // auto-advance
  }
  prev.addEventListener("click", (e) => { e.stopPropagation(); load(idx - 1, true); });
  next.addEventListener("click", (e) => { e.stopPropagation(); load(idx + 1, true); });

  wantSound = true;              // first attempt: with sound (falls back to muted)
  load(idx, false);

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (v.muted || v.paused) { userMuted = false; playWithSound(); }
    else { userMuted = true; wantSound = false; v.muted = true; render(); }
  });
  // tap anywhere on the video frame (not on the arrows/sound button) = sound on/off
  frame.addEventListener("click", (e) => { if (e.target.closest("button")) return; e.stopPropagation(); btn.click(); });
  ["volumechange", "play", "pause"].forEach((ev) => v.addEventListener(ev, render));
  v.addEventListener("loadedmetadata", () => {
    if (!HERO_VIDEOS[idx].aspect && v.videoWidth) { aspect = v.videoWidth / v.videoHeight; fit(true); }
  });

  // first interaction anywhere on the page → sound on
  const firstGesture = (e) => {
    ["click", "touchend", "keydown"].forEach((ev) => document.removeEventListener(ev, firstGesture, true));
    if (e && e.target && frame.contains(e.target)) return;   // taps on the video itself are handled by the frame
    if (!userMuted && v.muted) playWithSound();
  };
  ["click", "touchend", "keydown"].forEach((ev) => document.addEventListener(ev, firstGesture, true));

  // pause while the hero is scrolled out of view
  if ("IntersectionObserver" in window) {
    let wasPlaying = true;
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (!inView) { wasPlaying = !v.paused; v.pause(); }
      else if (wasPlaying && !reduceMotion) { const p = v.play(); if (p) p.catch(playMuted); }
    }, { threshold: 0.2 }).observe(v);
  }
})();

// ---------- Rotating phrase in the statement ----------
(function rotator() {
  const box = document.querySelector(".rotator");
  if (!box) return;
  const phrases = box.dataset.phrases.split("|");
  box.textContent = "";
  // build every phrase (all stacked in one grid cell → width of the widest, nothing shifts)
  const els = phrases.map((text, k) => {
    const ph = document.createElement("span");
    ph.className = "phrase" + (k === 0 ? " is-in" : "");
    [...text].forEach((c, i) => {
      const ch = document.createElement("span");
      ch.className = "ch";
      ch.style.setProperty("--i", i);
      ch.textContent = c === " " ? " " : c;
      ph.appendChild(ch);
    });
    box.appendChild(ph);
    return ph;
  });
  let cur = 0, timer = null;
  // cell width follows the current phrase, so the centred line re-centres smoothly
  const fit = () => { box.style.width = els[cur].getBoundingClientRect().width + "px"; };
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);
  if (reduceMotion || els.length < 2) return;
  const next = () => {
    const out = els[cur];
    cur = (cur + 1) % els.length;
    const inn = els[cur];
    fit();
    out.classList.remove("is-in"); out.classList.add("is-out");
    setTimeout(() => out.classList.remove("is-out"), 750);   // reset below, while invisible
    setTimeout(() => inn.classList.add("is-in"), 135);
  };
  const start = () => { if (!timer) timer = setInterval(next, 2500); };
  const stop = () => { clearInterval(timer); timer = null; };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(box);
  } else start();
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : null));
})();

// ---------- Build strips ----------
// phones: only the hero strip; desktop/tablet: the two crossing strips
const tracks = [...document.querySelectorAll(phoneLayout ? ".hero-strips .track" : ".work .track")];
const work = document.getElementById("work");

function makeTile(ad, { video, mobile }) {
  const el = document.createElement("div");
  el.className = ad.wide ? "ad wide" : "ad";
  if (video && ad.src) {
    const vid = document.createElement("video");
    // iOS needs these as attributes, set before src, for silent inline playback
    vid.setAttribute("muted", ""); vid.muted = true;
    vid.setAttribute("playsinline", ""); vid.playsInline = true;
    vid.loop = true;
    vid.preload = "none";
    vid.disablePictureInPicture = true;
    if (ad.poster) vid.poster = ad.poster;
    vid.dataset.src = (mobile && ad.srcMobile) || ad.src; // loaded only when on screen
    vid.setAttribute("aria-label", `${ad.label} ad`);
    el.appendChild(vid);
  } else {
    const img = document.createElement("img");
    img.src = ad.poster || "";
    img.alt = `${ad.label} ad`;
    img.width = 360; img.height = 480;
    img.loading = "lazy";
    img.decoding = "async";
    el.appendChild(img);
  }
  return el;
}

if (phoneLayout) {
  /* phones: no strips (the hero videos play full screen behind the headline) */
} else if (isLite) {
  /* TOUCH TABLETS: compromise for smoothness
     - strips loop on their own with a CSS animation (runs on the GPU compositor,
       no JavaScript per frame, no scroll handler at all)
     - 6 tiles per strip (different ads on each), duplicated once for a seamless loop
     - small mobile video files, loaded/played only while on screen */
  tracks.forEach((t) => {
    const front = t.dataset.dir === "1";
    const half = Math.ceil(ADS.length / 2);
    const set = ADS.length < 8 ? (front ? ADS : ADS.slice(half).concat(ADS.slice(0, half))) : (front ? ADS.slice(0, half) : ADS.slice(half));
    const frag = document.createDocumentFragment();
    [0, 1].forEach(() => set.forEach((ad) => frag.appendChild(makeTile(ad, { video: true, mobile: true }))));
    t.appendChild(frag);
  });
} else {
  /* DESKTOP: scroll-driven strips, video in both (back strip starts halfway through the list) */
  tracks.forEach((t) => {
    const front = t.dataset.dir === "1";
    const half = Math.ceil(ADS.length / 2);
    const list = front ? ADS : ADS.slice(half).concat(ADS.slice(0, half));
    const frag = document.createDocumentFragment();
    for (let r = 0; r < 3; r++) list.forEach((ad) => frag.appendChild(makeTile(ad, { video: true, mobile: false })));
    t.appendChild(frag);
  });
}

// Load + play each ad video only while it's on screen; pause (and keep it light) otherwise
const videos = [...document.querySelectorAll(".ad video")];
if ("IntersectionObserver" in window) {
  const vio = new IntersectionObserver((entries) => {
    entries.forEach(({ target: vid, isIntersecting }) => {
      if (isIntersecting) {
        if (!vid.src) vid.src = vid.dataset.src;
        const p = vid.play(); if (p) p.catch(() => {});
      } else if (!vid.paused) vid.pause();
    });
  }, { threshold: 0.05 });
  videos.forEach((vid) => vio.observe(vid));
} else {
  videos.forEach((vid) => { vid.src = vid.dataset.src; vid.autoplay = true; });
}

// Strips section in view? (pauses the phone animation when off screen)
let workVisible = true, ticking = false;
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    workVisible = e.isIntersecting;
    work.classList.toggle("in-view", workVisible);
    if (workVisible && !isLite && !phoneLayout) onScroll();
  }, { rootMargin: "100px 0px" }).observe(work);
} else work.classList.add("in-view");

// ---------- Scroll-driven movement (desktop only) ----------
// Front strip moves left→right, back strip right→left (slower), as you scroll.
// Measurements are cached; each frame only sets a transform (no layout reads).
let workTop = 0, workH = 0, vh = 0, trackW = [];

function measure() {
  vh = window.innerHeight;
  workTop = work.getBoundingClientRect().top + window.scrollY;
  workH = work.offsetHeight;
  trackW = tracks.map((t) => t.scrollWidth);
}

function update() {
  ticking = false;
  const rectTop = workTop - window.scrollY;
  const p = Math.min(Math.max((vh - rectTop) / (vh + workH), 0), 1);
  tracks.forEach((t, i) => {
    const dir = +t.dataset.dir;
    const speed = +t.dataset.speed;
    const w = trackW[i];
    const x = -w * 0.25 + dir * (p - 0.5) * w * 0.66 * speed;
    t.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
  });
}

function onScroll() {
  if (workVisible && !ticking) { ticking = true; requestAnimationFrame(update); }
}

function onResize() { if (!isLite && !phoneLayout) { measure(); update(); } schedulePaint(); }

if (!isLite && !phoneLayout) {
  measure();
  update();
  if (!reduceMotion) window.addEventListener("scroll", onScroll, { passive: true });
}
window.addEventListener("resize", onResize);
window.addEventListener("orientationchange", onResize);
// paint lights after fonts/layout settle so section positions are right
const settle = () => { if (!isLite && !phoneLayout) { measure(); update(); } schedulePaint(); };
if (document.readyState === "complete") schedulePaint();
else window.addEventListener("load", settle);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
schedulePaint();

// ---------- Case files: stacking cards + full-screen case ----------
(function caseFiles() {
  const stack = document.getElementById("casesStack");
  if (!stack || !CASE_STUDIES.length) return;
  const small = window.matchMedia("(max-width: 820px)").matches;
  const num = (i) => String(i + 1).padStart(2, "0");
  const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  stack.innerHTML = CASE_STUDIES.map((c, i) => `
    <button class="cf-card" data-i="${i}" style="top:calc(9svh + ${i * 14}px)" aria-label="Open campaign: ${c.name}">
      <span class="cf-in">
        <video muted loop playsinline preload="none" poster="${c.poster}" data-src="${(small && c.loopMobile) || c.loop}" aria-hidden="true"></video>
        <span class="cf-shade"></span>
        <span class="cf-bottom"><span class="cf-name">${c.name}</span><span class="cf-tag" style="display:block">${c.tag}</span></span>
        <span class="cf-open">${ARROW}</span>
      </span>
    </button>`).join("");
  const cards = [...stack.querySelectorAll(".cf-card")];

  // card videos: load + play only while visible
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (!v.src) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => {}); }
      else if (!v.paused) v.pause();
    }), { threshold: 0.05 });
    cards.forEach((c) => io.observe(c.querySelector("video")));
  }

  // stacking: the covered card shrinks and darkens as the next one slides over it
  let near = false, tick = false;
  function stackFx() {
    tick = false;
    const vh = window.innerHeight;
    cards.forEach((c, i) => {
      const inner = c.firstElementChild, next = cards[i + 1];
      if (!next) return;
      const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = Math.min(Math.max(1 - (b.top - a.top) / (a.height + vh * 0.07), 0), 1);
      inner.style.transform = p > 0.001 ? `scale(${(1 - 0.08 * p).toFixed(4)})` : "";
      inner.style.filter = p > 0.01 ? `brightness(${(1 - 0.55 * p).toFixed(3)})` : "";
    });
  }
  if (!reduceMotion && small) {
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { near = e.isIntersecting; }, { rootMargin: "200px 0px" }).observe(stack);
    else near = true;
    window.addEventListener("scroll", () => { if (near && !tick) { tick = true; requestAnimationFrame(stackFx); } }, { passive: true });
  }

  // ---- open case: the card grows into a full-screen page ----
  let open = null;
  const heroPlayer = document.getElementById("heroPlayer");
  function caseHTML(c, i) {
    const nx = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
    return `
      <button class="cf-snd" type="button" aria-pressed="false" aria-label="Turn sound on">
        <svg class="off" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>
        <svg class="on" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>
      </button>
      <button class="cf-x" type="button" aria-label="Close case"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="cf-body" style="--ar:${c.aspect || 9 / 16};--bd:url('${c.backdrop || c.poster}')">
        <figure class="cf-film" style="margin:0"><video muted loop playsinline autoplay poster="${c.poster}" src="${(small && c.filmMobile) || c.film}" aria-label="${c.name} campaign film, tap for sound"></video></figure>
        <div class="cf-content">
        <div class="cf-head cf-rise cf-d1">
          <h3>${c.name}</h3>
          <p class="cf-brief">${c.brief}</p>
          ${c.photos || c.ref ? `<div class="cf-making">
            ${c.photos ? `<div class="cf-row cf-in-photos"><span class="cf-mono">The only input</span><div class="cf-thumbs">${c.photos.map(([src, alt]) => `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">`).join("")}</div><p>A few photos of the product. Everything else in the campaign was built from these.</p></div>` : ""}
            ${c.ref ? `<figure class="cf-row cf-ref"><span class="cf-mono">Working reference</span><img src="${c.ref}" alt="${c.refAlt || "Working reference"}" loading="lazy" decoding="async"><figcaption>${c.refNote || ""}</figcaption></figure>` : ""}
          </div>` : ""}
        </div>
        <div class="cf-grid cf-rise cf-d2">${c.stills.slice(0, 5).map((s, k) => `<figure class="cf-g${k + 1}"><img src="${s}" alt="${c.name}, still ${k + 1}" loading="lazy" decoding="async"></figure>`).join("")}</div>
        <div class="cf-ctawrap"><a class="btn-primary cf-cta" href="#contact"><span>Get in touch</span></a></div>
        <a class="cf-next" href="#cases" data-next="${(i + 1) % CASE_STUDIES.length}"><span class="cf-mono" style="color:var(--muted)">Next case</span><b>${nx.name} →</b></a>
        </div>
      </div>`;
  }
  function setRect(el, r, rad) {
    el.style.setProperty("--t", r.top + "px"); el.style.setProperty("--r", (innerWidth - r.right) + "px");
    el.style.setProperty("--b", (innerHeight - r.bottom) + "px"); el.style.setProperty("--l", r.left + "px");
    el.style.setProperty("--rad", rad);
  }
  function openCase(i, instant) {
    const c = CASE_STUDIES[i], card = cards[i];
    if (heroPlayer && !heroPlayer.paused) heroPlayer.pause();
    const el = document.createElement("div");
    el.className = "cf-case"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", c.name + " campaign");
    el.innerHTML = caseHTML(c, i);
    const from = card.firstElementChild.getBoundingClientRect();
    if (!instant && !reduceMotion) setRect(el, from, "22px");
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    el.getBoundingClientRect();
    requestAnimationFrame(() => { setRect(el, { top: 0, right: innerWidth, bottom: innerHeight, left: 0 }, "0px"); el.classList.add("full"); });
    const film = el.querySelector(".cf-film video"), snd = el.querySelector(".cf-snd");
    const p = film.play(); if (p) p.catch(() => {});
    snd.addEventListener("click", () => {
      film.muted = !film.muted; if (!film.muted) { const q = film.play(); if (q) q.catch(() => {}); }
      snd.setAttribute("aria-pressed", String(!film.muted)); snd.setAttribute("aria-label", film.muted ? "Turn sound on" : "Mute");
    });
    el.querySelector(".cf-film").addEventListener("click", () => snd.click());   // tap anywhere on the film = sound on/off
    el.querySelector(".cf-x").addEventListener("click", () => closeCase());
    el.querySelector(".cf-cta").addEventListener("click", (e) => { e.preventDefault(); closeCase(true); setTimeout(() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" }), 80); });
    el.querySelector(".cf-next").addEventListener("click", (e) => { e.preventDefault(); const n = +e.currentTarget.dataset.next; closeCase(true); openCase(n, true); });
    open = { el, i, card };
    el.querySelector(".cf-x").focus({ preventScroll: true });
  }
  function closeCase(instant) {
    if (!open) return;
    const { el, card } = open; open = null;
    const v = el.querySelector("video"); if (v) v.pause();
    const done = () => { el.remove(); if (!open) document.documentElement.style.overflow = ""; };
    if (instant || reduceMotion) { done(); return; }
    el.scrollTop = 0; el.classList.remove("full");
    setRect(el, card.firstElementChild.getBoundingClientRect(), "22px");
    setTimeout(done, 640);
    card.focus({ preventScroll: true });
  }
  stack.addEventListener("click", (e) => { const c = e.target.closest(".cf-card"); if (c) openCase(+c.dataset.i); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCase(); });
})();

// ---------- What we do: the spot clip plays only while on screen ----------
// The clip (compilation-spot) is cut to start on the beach shot, so it starts and loops from there.
(() => {
  const v = document.querySelector(".wwd-media video[data-src]");
  if (!v) return;
  const small = matchMedia("(max-width: 820px)").matches;
  v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
  v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
  v.disablePictureInPicture = true;
  let visible = false;
  const play = () => { if (!visible || reduceMotion) return; const p = v.play(); if (p) p.catch(() => {}); };
  v.addEventListener("loadedmetadata", play);
  v.addEventListener("canplay", play);
  const load = () => { if (!v.src) { v.preload = "auto"; v.src = v.dataset.src + (small ? "-m" : "") + ".mp4"; v.load(); } };
  // iPhones in low-power mode can block autoplay: try again on the first touch or scroll
  const nudge = () => { if (visible && v.paused) play(); };
  ["touchstart", "scroll", "click"].forEach((t) => addEventListener(t, nudge, { passive: true }));
  if (!("IntersectionObserver" in window)) { visible = true; load(); play(); return; }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { load(); play(); } else v.pause();
  }, { rootMargin: "200px 0px" }).observe(v);
})();

// ---------- Inquiry form ----------
// Saves each inquiry to the "inquiries" table of the Supabase project "AI video".
// The publishable key below can only ADD rows (row-level security); nobody can read them through it.
(() => {
  const f = document.getElementById("inquiry");
  if (!f) return;
  const SUPABASE_URL = "https://mqwfnghxthlozdvbgipb.supabase.co";
  const SUPABASE_KEY = "sb_publishable_xLL8RlAFLhhUfBYs4aJLoQ_iKAPsvEH";
  // Web3Forms access key: e-mails each inquiry to the address registered with this key (public by design)
  const WEB3FORMS_KEY = "e761f3a2-78d2-407f-9b2f-bf4f08c9e10f";
  const msg = f.querySelector(".form-msg");
  // after a successful send: the fields fade out, the panel shrinks, a check mark draws itself
  const showSent = () => {
    const from = f.offsetHeight;
    f.classList.add("is-leaving");
    setTimeout(() => {
      [...f.children].forEach((c) => { c.style.display = "none"; });
      const done = document.createElement("div");
      done.className = "sent"; done.setAttribute("role", "status");
      done.innerHTML = '<svg class="sent-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7.5 7.5L37.5 19"/></svg>' +
        '<p class="sent-title">Sent.</p><p class="sent-sub">Thanks for reaching out. I\'ll get back to you within a few days.</p>';
      f.appendChild(done);
      const to = f.offsetHeight;
      f.style.height = from + "px"; f.offsetHeight; // start from the old height
      f.classList.remove("is-leaving"); f.classList.add("is-sent");
      f.style.height = to + "px";
      setTimeout(() => { f.style.height = ""; }, 600);
    }, reduceMotion ? 0 : 380);
  };
  const say = (t, err) => { msg.textContent = t; msg.classList.toggle("err", !!err); };
  f.addEventListener("input", (e) => { const fl = e.target.closest(".field"); if (fl) fl.classList.remove("bad"); if (msg.classList.contains("err")) say(""); });
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (f.website && f.website.value) { f.reset(); say("Thanks. I'll be in touch soon."); return; } // spam trap
    const name = f.name.value.trim(), email = f.email.value.trim();
    const bad = [];
    if (!name) bad.push(f.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push(f.email);
    bad.forEach((i) => i.closest(".field").classList.add("bad"));
    if (bad.length) { say(bad[0] === f.name ? "Add your name." : "Add an email I can reply to.", true); bad[0].focus(); return; }
    const row = {
      name: name.slice(0, 200), email: email.slice(0, 320),
      brand: f.brand.value.trim().slice(0, 500) || null,
      needs: [...f.querySelectorAll('input[name="need"]:checked')].map((i) => i.value),
      message: f.message.value.trim().slice(0, 5000) || null,
    };
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true; say("Sending…");
    // 1) save to Supabase  2) e-mail via Web3Forms. Both run at once; "Sent" shows if either worked.
    const toSupabase = fetch(SUPABASE_URL + "/rest/v1/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, Prefer: "return=minimal" },
      body: JSON.stringify(row),
    }).then((r) => { if (!r.ok) throw new Error("supabase " + r.status); });
    const toEmail = fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "New inquiry from " + row.name + (row.brand ? " (" + row.brand + ")" : "") + " – oliverhuml.com/ai-video",
        from_name: "oliverhuml.com/ai-video",
        replyto: row.email,
        Name: row.name, Email: row.email, Brand: row.brand || "–",
        "What they need": row.needs.length ? row.needs.join(", ") : "Not sure yet",
        Message: row.message || "–",
      }),
    }).then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok || j.success === false) throw new Error("web3forms " + r.status); });
    const results = await Promise.allSettled([toSupabase, toEmail]);
    if (results.some((x) => x.status === "fulfilled")) {
      f.reset(); say(""); showSent();
      return;
    }
    say("That didn't go through. Try again, or email me at contact@oliverhuml.com.", true);
    btn.disabled = false;
  });
})();
