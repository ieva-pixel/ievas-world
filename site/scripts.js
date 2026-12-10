/* ═══════════════════════════════════════════════════════════════════════════
   Ieva's World, interactions
   ───────────────────────────────────────────────────────────────────────────
   Sections:
     1. DATA           , projects + ovals (edit copy here)
     2. BUILD          , DOM construction (hero letters, work cards, ovals)
     3. SCROLL DRIVERS , hero letter reveal, pinned scenes, work card swap
     4. REVEAL OBSERVER, fade/slide in on enter
     5. NAV OBSERVER   , active section indicator
   ═══════════════════════════════════════════════════════════════════════════ */

/* ─── 1. DATA ─────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    num: '01',
    eyebrow: '2022 to 2025 · Lead UX/UI · PwC Switzerland',
    title:   'PwC Bridge',
    desc:    "Designing a custom workspace that gave PwC Switzerland's teams everything they needed in one easy-to-use place.",
    bg:      'linear-gradient(135deg,#1e2c0e 0%,#2c3d12 100%)',
    accent:  '#8FA96B',
    href:    'work/pwc-bridge/',
    image:   'work/pwc-bridge/Risk management dashboard on an office laptop.png',
  },
  {
    num: '02',
    eyebrow: 'UX/UI · PwC Switzerland',
    title:   'Data Point Collector',
    desc:    'Designing an internal workspace for document preparation, review and delivery.',
    bg:      'linear-gradient(135deg,#1e2c0e 0%,#2c3d12 100%)',
    accent:  '#8FA96B',
    href:    'work/data-point-collector/',
    image:   'work/data-point-collector/engagement-history.png',
  },
  {
    num: '03',
    eyebrow: '2021 · UX/UI · Certifaction AG',
    title:   'Certifaction',
    desc:    'A three-month UX internship at Certifaction, a Swiss provider of secure, privacy-friendly eSignatures.',
    bg:      'linear-gradient(135deg,#0a1520 0%,#162436 100%)',
    accent:  '#6B8FA9',
    href:    'work/certifaction/',
    image:   'work/certifaction/hero-archive-landscape.png',
  },
  {
    num: '04',
    eyebrow: '2025 to 2026 · UX/UI · Personal',
    title:   'Hey Honey',
    desc:    'A mobile-first marketplace where people can discover local honey, buy directly from beekeepers, set up subscriptions and send gifts.',
    bg:      'linear-gradient(135deg,#2e2208 0%,#4a3810 100%)',
    accent:  '#C8A84B',
    href:    'work/hey-honey/',
    image:   'work/hey-honey/hero-meadow-hifi.png',
  },
  {
    num: '04', hidden: true,
    eyebrow: '2021 to 2026 · UX/UI · Personal',
    title:   'Share Your Bag',
    desc:    'Revisiting my first UX project five years later, with a product mindset. A peer-to-peer marketplace for designer handbag rentals.',
    bg:      'linear-gradient(135deg,#22152a 0%,#36204a 100%)',
    accent:  '#A98FA9',
    href:    'work/share-your-bag/',
    image:   'work/share-your-bag/hero-card-landscape.png',
  },
].filter(project => !project.hidden);

const CIRCLES = [
  { label: 'Listen and\ndefine',  variant: 'listen'   },
  { label: 'Strategy and\nplan',  variant: 'strategy' },
  { label: 'Design and\nrefine',  variant: 'design'   },
  { label: 'Build and\ntest',     variant: 'build'    },
];

/* ─── 2. BUILD ────────────────────────────────────────────────────────── */

// 2a. Hero letters, split into spans for color reveal
const heroLine1El = document.getElementById('heroLine1');
const heroLine2El = document.getElementById('heroLine2');
const allLetterEls = [];

function buildHeroLine(text, container) {
  text.split('').forEach((ch) => {
    const span = document.createElement('span');
    span.className = 'hero-letter';
    span.textContent = ch === ' ' ? ' ' : ch;
    container.appendChild(span);
    allLetterEls.push(span);
  });
}
buildHeroLine("ieva's", heroLine1El);
buildHeroLine('world',  heroLine2El);

// 2b. Project cards, stacked, JS swaps them on scroll
const workCardsEl   = document.getElementById('workCards');
const workProgressEl = document.getElementById('workProgress');
const workVisualEl  = document.getElementById('workVisual');

// Each column has its own clipped track, like turning a page on scroll.
const workVisualEls = [];
workCardsEl.innerHTML = '<div class="work-scene"><div class="work-lane work-lane-description"></div><div class="work-lane work-lane-image"></div><div class="work-lane work-lane-title"></div></div><div class="work-mobile-list"></div>';
const workDescriptionLane = workCardsEl.querySelector('.work-lane-description');
const workImageLane = workCardsEl.querySelector('.work-lane-image');
const workTitleLane = workCardsEl.querySelector('.work-lane-title');
const workMobileList = workCardsEl.querySelector('.work-mobile-list');
const workCardEls = PROJECTS.map((p) => {
  const description = document.createElement('div');
  description.className = 'work-lane-slide work-lane-copy';
  description.innerHTML = `<p class="project-desc">${p.desc}</p><a href="${p.href}" class="pill pill-dark">View case study</a>`;
  const image = document.createElement('div');
  image.className = 'work-lane-slide work-lane-picture';
  image.innerHTML = `<img src="${p.image}" alt="${p.title}" loading="lazy" />`;
  const title = document.createElement('div');
  title.className = 'work-lane-slide work-lane-heading';
  title.innerHTML = `<h3 class="project-title">${p.title}</h3><div class="project-eyebrow">${p.eyebrow}</div><span class="work-card-counter">${p.num}&thinsp;/&thinsp;${String(PROJECTS.length).padStart(2, '0')}</span>`;
  const mobile = document.createElement('article');
  mobile.className = 'work-mobile-card';
  mobile.innerHTML = `<img src="${p.image}" alt="${p.title}" loading="lazy"/><h3 class="project-title">${p.title}</h3><div class="project-eyebrow">${p.eyebrow}</div><span class="work-card-counter">${p.num}&thinsp;/&thinsp;${String(PROJECTS.length).padStart(2, '0')}</span><p class="project-desc">${p.desc}</p><a href="${p.href}" class="pill pill-dark">View case study</a>`;
  workDescriptionLane.appendChild(description);
  workImageLane.appendChild(image);
  workTitleLane.appendChild(title);
  workMobileList.appendChild(mobile);
  return { description, image, title, mobile };
});

// 2c. Process orbit, circle blobs
gsap.registerPlugin(ScrollTrigger);

const CIRCLE_SIZE = Math.round(Math.min(210, window.innerWidth * 0.28, window.innerHeight * 0.29));
const ORBIT_R = Math.round(Math.min(window.innerWidth * 0.21, window.innerHeight * 0.29, 230));
const EXIT_R  = Math.hypot(window.innerWidth / 2, window.innerHeight / 2) + CIRCLE_SIZE;

const procOrbitStage = document.getElementById('procOrbitStage');

// Orbit ring
const procRingEl = document.createElement('div');
procRingEl.className = 'proc-ring';
procRingEl.style.cssText = `width:${ORBIT_R * 2}px;height:${ORBIT_R * 2}px;left:calc(50% - ${ORBIT_R}px);top:calc(50% - ${ORBIT_R}px);`;
if (procOrbitStage) procOrbitStage.appendChild(procRingEl);

// Reference circle textures; the fourth step reuses the warm circle.
const PROCESS_SHAPES = {
  build: 'images/process/shape-circle1.webp',
  listen: 'images/process/shape-circle1.webp',
  strategy: 'images/process/shape-circle3.webp',
  design: 'images/process/shape-circle2.webp',
};

// Keep one set of balls on a shared layer through the statement and orbit.
const statementScene = document.getElementById('statement');
const processWrap = document.getElementById('process-wrap');
const processEntryRadius = ORBIT_R * 1.35;
let processApproach = 1;
let previewEntrance = 1;
let previewBackdrop = null;
if (statementScene && processWrap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const backdrop = document.createElement('div');
  previewBackdrop = backdrop;
  backdrop.className = 'statement-orbit-preview';
  document.body.appendChild(backdrop);
  document.body.classList.add('continuous-process-preview');
  const updatePreviewOrbs = () => {
    const processTop = processWrap.getBoundingClientRect().top;
    const statementTop = document.getElementById('statement-wrap').getBoundingClientRect().top;
    const approach = Math.max(0, Math.min(1, (window.innerHeight - processTop) / window.innerHeight));
    processApproach = approach;
    const eased = approach * approach * (3 - 2 * approach);
    document.documentElement.style.setProperty('--process-blend', eased);
    document.documentElement.style.setProperty('--statement-exit-opacity', 1 - Math.max(0, Math.min(1, (approach - 0.12) / 0.48)));
    document.documentElement.style.setProperty('--process-heading-opacity', Math.max(0, Math.min(1, (approach - 0.72) / 0.28)));
    backdrop.style.visibility = statementTop <= 0 && processWrap.getBoundingClientRect().bottom > 0 ? 'visible' : 'hidden';
    const entrance = Math.max(0, Math.min(1, -statementTop / (window.innerHeight * 0.45)));
    previewEntrance = entrance * entrance * (3 - 2 * entrance);
    backdrop.style.opacity = previewEntrance;
  };
  window.addEventListener('scroll', updatePreviewOrbs, { passive: true });
  window.addEventListener('resize', updatePreviewOrbs, { passive: true });
  updatePreviewOrbs();
}

const circleEls = procOrbitStage ? CIRCLES.map((c) => {
  const slot = document.createElement('div');
  slot.className = 'proc-circle-slot';
  slot.style.cssText = `width:${CIRCLE_SIZE}px;height:${CIRCLE_SIZE}px;left:calc(50% - ${CIRCLE_SIZE / 2}px);top:calc(50% - ${CIRCLE_SIZE / 2}px);opacity:0;`;

  const wrap = document.createElement('div');
  wrap.className = 'proc-circle';

  const orb = document.createElement('div');
  orb.className = `proc-circle-orb proc-circle-orb--${c.variant}`;
  const texture = document.createElement('img');
  texture.src = PROCESS_SHAPES[c.variant];
  texture.alt = '';
  texture.setAttribute('aria-hidden', 'true');
  orb.appendChild(texture);

  const label = document.createElement('span');
  label.className = 'orb-content';
  label.innerHTML = c.label.replace('\n', '<br>');

  wrap.appendChild(orb);
  wrap.appendChild(label);
  slot.appendChild(wrap);
  (previewBackdrop || procOrbitStage).appendChild(slot);
  return slot;
}) : [];

// Orbit state, driven by scroll progress via proxy
const orbitState = { radius: processEntryRadius, alpha: 1, angleOffset: -Math.PI * 0.6 };
let orbitBaseAngle = -Math.PI / 2;
const N = CIRCLES.length;

// Scroll-scrubbed timeline via proxy object
const orbitProxy = { p: 0 };
const ENTRY_END = 0.25, ORBIT_END = 0.75;
const ORBIT_ANGLE = Math.PI * 0.6;            // main rotation, 108°
const EDGE_ANGLE  = ORBIT_ANGLE * 0.25;       // matches angular-velocity continuity at boundaries

function easeOut2(t) { return 1 - (1 - t) * (1 - t); }
function easeIn2(t)  { return t * t; }

function updateOrbitFromProgress() {
  const p = orbitProxy.p;
  if (p <= ENTRY_END) {
    const t  = p / ENTRY_END;
    const eR = easeOut2(t);
    orbitState.radius      = processEntryRadius - (processEntryRadius - ORBIT_R) * eR;
    orbitState.angleOffset = -Math.PI * 0.6 * (1 - eR);
    orbitState.alpha       = 1;
    orbitBaseAngle         = -Math.PI / 2 + EDGE_ANGLE * easeIn2(t);
  } else if (p <= ORBIT_END) {
    const rp = (p - ENTRY_END) / (ORBIT_END - ENTRY_END);
    orbitState.radius      = ORBIT_R;
    orbitState.angleOffset = 0;
    orbitState.alpha       = 1;
    orbitBaseAngle         = -Math.PI / 2 + EDGE_ANGLE + ORBIT_ANGLE * rp;
  } else {
    const op = (p - ORBIT_END) / (1 - ORBIT_END);
    const eR = easeIn2(op);
    orbitState.radius      = ORBIT_R + (EXIT_R - ORBIT_R) * eR;
    orbitState.angleOffset = Math.PI * 0.6 * eR;
    orbitState.alpha       = 1 - eR;
    orbitBaseAngle         = -Math.PI / 2 + EDGE_ANGLE + ORBIT_ANGLE + EDGE_ANGLE * easeOut2(op);
  }
}

const orbitScrollTl = gsap.timeline({ paused: true })
  .to(orbitProxy, { p: 1, ease: 'none', onUpdate: updateOrbitFromProgress });

let lastOrbitProgress = null;
let lastProcessApproach = null;
gsap.ticker.add(() => {
  if (lastOrbitProgress === orbitProxy.p && lastProcessApproach === processApproach) return;
  lastOrbitProgress = orbitProxy.p;
  lastProcessApproach = processApproach;
  const easedApproach = processApproach * processApproach * (3 - 2 * processApproach);
  const entering = previewBackdrop && processApproach < 1;
  const radius = entering ? processEntryRadius * (0.78 + easedApproach * 0.22) : orbitState.radius;
  const scale = entering ? 0.43 + easedApproach * 0.57 : 1;
  circleEls.forEach((el, i) => {
    const a = (i / N) * Math.PI * 2 + (entering ? -Math.PI / 2 - Math.PI * 0.6 : orbitBaseAngle + orbitState.angleOffset);
    el.style.transform = `translate(${(Math.cos(a) * radius).toFixed(2)}px,${(Math.sin(a) * radius).toFixed(2)}px) scale(${scale})`;
    el.style.opacity = entering ? 0.4 + easedApproach * 0.6 : orbitState.alpha;
    el.querySelector('.orb-content').style.opacity = entering ? 0 : Math.min(1, orbitProxy.p / (ENTRY_END * 0.65));

  });

  // Process enters through native sticky positioning. Avoid scroll-cancelling
  // transforms here: compositor scrolling can run ahead of JavaScript and make
  // the green section jump when the visitor scrolls quickly or reverses.
});

// Defer trigger until fonts/layout settle
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
  ScrollTrigger.create({
    trigger:   '#process-wrap',
    start:     'top top',
    end:       'bottom bottom',
    scrub:     0.65,
    animation: orbitScrollTl,
  });
});

// 2d. Decorative star SVG generators
function sparkleStar(size, color) {
  const s = size / 2, t = s * 0.07;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><path d="M${s} 0 L${s+t} ${s-t} L${size} ${s} L${s+t} ${s+t} L${s} ${size} L${s-t} ${s+t} L0 ${s} L${s-t} ${s-t}Z" fill="${color}"/></svg>`;
}
function starburst8(size, color, innerRatio = 0.35) {
  const s = size / 2; let d = '';
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8 - Math.PI / 2;
    const r = i % 2 === 0 ? s : s * innerRatio;
    d += (i === 0 ? 'M' : 'L') + ' ' + (s + r * Math.cos(angle)).toFixed(2) + ' ' + (s + r * Math.sin(angle)).toFixed(2) + ' ';
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><path d="${d}Z" fill="${color}"/></svg>`;
}
function starburst6(size, color) {
  const s = size / 2; let d = '';
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6 - Math.PI / 2;
    const r = i % 2 === 0 ? s : s * 0.08;
    d += (i === 0 ? 'M' : 'L') + ' ' + (s + r * Math.cos(angle)).toFixed(2) + ' ' + (s + r * Math.sin(angle)).toFixed(2) + ' ';
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><path d="${d}Z" fill="${color}"/></svg>`;
}
function starSvg(type, size, color) {
  if (type === 'sparkle') return sparkleStar(size, color);
  if (type === 'burst6')  return starburst6(size, color);
  return starburst8(size, color, 0.28);
}
function spinClass(type) {
  if (type === 'burst8') return 'star-spin-slow';
  if (type === 'burst6') return 'star-spin-reverse';
  return 'star-spin';
}

function placeStar(parent, def) {
  const wrap = document.createElement('div');
  wrap.style.cssText = `position:absolute;left:${def.x};top:${def.y};width:${def.size}px;height:${def.size}px;margin-left:-${def.size/2}px;margin-top:-${def.size/2}px;opacity:0;will-change:transform,opacity;transition:opacity .8s ease;`;
  if (def.baseOp != null) wrap.dataset.baseOpacity = def.baseOp;
  const inner = document.createElement('div');
  inner.className = spinClass(def.type);
  inner.innerHTML = starSvg(def.type, def.size, def.color);
  wrap.appendChild(inner);
  parent.appendChild(wrap);
  return wrap;
}

// Statement scene stars
const stmtStarsEl = document.getElementById('statementStars');
const stmtDecor = [];
[
  { x:'8%',  y:'15%', size:32, type:'burst8',  color:'#3A4A16', speed:80,  baseOp:0.65 },
  { x:'88%', y:'10%', size:20, type:'burst6',  color:'#3A4A16', speed:120, baseOp:0.55 },
  { x:'78%', y:'68%', size:48, type:'burst8',  color:'#5C7A22', speed:55,  baseOp:0.5  },
  { x:'50%', y:'6%',  size:14, type:'sparkle', color:'#3A4A16', speed:70,  baseOp:0.5  },
  { x:'92%', y:'48%', size:22, type:'burst6',  color:'#5C7A22', speed:110, baseOp:0.55 },
  { x:'12%', y:'72%', size:28, type:'burst8',  color:'#C4622A', speed:95,  baseOp:0.75 },
  { x:'62%', y:'82%', size:16, type:'sparkle', color:'#C4622A', speed:85,  baseOp:0.8  },
  { x:'35%', y:'92%', size:10, type:'sparkle', color:'#C4622A', speed:60,  baseOp:0.6  },
  { x:'72%', y:'28%', size:22, type:'burst6',  color:'#24445A', speed:100, baseOp:0.7  },
  { x:'4%',  y:'45%', size:14, type:'sparkle', color:'#24445A', speed:75,  baseOp:0.65 },
  { x:'85%', y:'85%', size:30, type:'burst8',  color:'#6B5A7A', speed:65,  baseOp:0.6  },
  { x:'22%', y:'22%', size:12, type:'sparkle', color:'#6B5A7A', speed:90,  baseOp:0.7  },
].forEach(def => {
  const el = placeStar(stmtStarsEl, def);
  stmtDecor.push({ el, speed: def.speed, baseY: 0 });
});

// Work scene stars
const workStarField = document.getElementById('workStarField');
const workStarItems = [
  { x:'4%',  y:'18%', size:32, type:'burst8',  color:'#C4622A', speed:0.14 },
  { x:'92%', y:'12%', size:20, type:'sparkle', color:'#6B5A7A', speed:0.20 },
  { x:'88%', y:'65%', size:44, type:'burst8',  color:'#24445A', speed:0.10 },
  { x:'6%',  y:'72%', size:18, type:'sparkle', color:'#C4622A', speed:0.17 },
  { x:'94%', y:'38%', size:14, type:'burst6',  color:'#5C7A22', speed:0.12 },
  { x:'3%',  y:'45%', size:26, type:'burst8',  color:'#6B5A7A', speed:0.08 },
  { x:'90%', y:'85%', size:16, type:'sparkle', color:'#24445A', speed:0.15 },
  { x:'8%',  y:'90%', size:12, type:'burst6',  color:'#C4622A', speed:0.11 },
].map(def => ({ el: placeStar(workStarField, def), speed: def.speed }));

// Work→About exit stars
const workExitStarsEl = document.getElementById('workExitStars');
const workExitStarItems = [
  { x:'10%', y:'20%', size:34, type:'burst8',  color:'#C4622A', speed:0.06 },
  { x:'85%', y:'15%', size:22, type:'sparkle', color:'#6B5A7A', speed:0.10 },
  { x:'70%', y:'70%', size:44, type:'burst8',  color:'#24445A', speed:0.05 },
  { x:'20%', y:'75%', size:16, type:'sparkle', color:'#C4622A', speed:0.09 },
  { x:'50%', y:'10%', size:18, type:'burst6',  color:'#6B5A7A', speed:0.07 },
].map(def => ({ el: placeStar(workExitStarsEl, def), speed: def.speed }));

/* ─── 3. SCROLL DRIVERS ───────────────────────────────────────────────── */
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function smooth(t) { return t * t * t * (t * (6 * t - 15) + 10); }
function progress(scrollY, top, bottom) { return (scrollY - top) / (bottom - top); }
function sceneProg(wrap) {
  if (!wrap) return 0;
  const rect = wrap.getBoundingClientRect();
  const wh   = window.innerHeight;
  return clamp01(-rect.top / (wrap.offsetHeight - wh));
}
// Returns 0→1 as wrap approaches from below over approachVh viewports, then stays 1
function approachInP(wrap, approachVh) {
  if (!wrap) return 1;
  const rect = wrap.getBoundingClientRect();
  return rect.top > 0 ? clamp01(1 - rect.top / (approachVh * window.innerHeight)) : 1;
}
// Returns 0→1 over the pin phase, but holds at 0 for the first `hold` fraction
function pinExitP(wrap, hold) {
  const p = sceneProg(wrap);
  return clamp01((p - hold) / (1 - hold));
}
// Returns 0→1 as nextWrap approaches: 0 while nextWrap.top > startVh*wh, 1 at endVh*wh
function approachExitP(nextWrap, startVh, endVh) {
  if (!nextWrap) return 0;
  const rect = nextWrap.getBoundingClientRect();
  const wh = window.innerHeight;
  return clamp01((startVh * wh - rect.top) / ((startVh - endVh) * wh));
}

// 3a. Hero letter reveal
function onHeroScroll() {
  const heroSection = document.getElementById('home');
  if (!heroSection) return;
  const heroTop = heroSection.offsetTop;
  const heroH   = heroSection.offsetHeight;
  const p = progress(window.scrollY, heroTop, heroTop + heroH * 0.75);
  const total = allLetterEls.length;
  allLetterEls.forEach((el, i) => {
    el.classList.toggle('lit', p >= i / total);
  });
}

// 3b. Scene 1, Statement (word changes, then Process slides over the content)
const stmtWrap    = document.getElementById('statement-wrap');
const stmtSection = document.getElementById('statement');
const stmtContent = document.getElementById('statementText');
const stmtWordOptions = Array.from(document.querySelectorAll('.statement-word-option'));

function setStatementWord(index) {
  stmtWordOptions.forEach((word, wordIndex) => {
    word.classList.toggle('is-active', wordIndex === index);
  });
}

function applyTimeline(p, content, decorItems, inP) {
  const rawIn     = inP !== undefined ? inP : 1;
  const delayedIn = clamp01((rawIn - 0.08) / 0.92);
  const _in  = 1 - Math.pow(1 - delayedIn, 2); // ease-out-quad: completes more gradually
  const outP = Math.pow(clamp01(p), 2.5);
  const op   = _in * (1 - outP);
  const scale = (0.70 + _in * 0.30) * (1 - outP * 0.26);
  const transY = (1 - _in) * 60 - outP * 110;
  const blur   = (1 - _in) * 20 + outP * 10;
  content.style.opacity   = op;
  content.style.filter    = `blur(${blur.toFixed(1)}px)`;
  content.style.transform = `translateY(${transY.toFixed(1)}px) scale(${scale.toFixed(3)})`;

  decorItems.forEach(({ el, speed, baseY }) => {
    const drift = outP * speed;
    el.style.opacity   = op * (el.dataset.baseOpacity || 1);
    el.style.transform = `translateY(${(baseY - drift).toFixed(1)}px)`;
  });
}

// 3c. Scene 2, Process
const procWrap    = document.getElementById('process-wrap');
const procSection = document.getElementById('process');

// 3d. Work card swap
const workPinWrap  = document.getElementById('work-pin-wrap');
const workSection  = document.getElementById('work');
const workHeaderEl = document.getElementById('workHeader');

// 3e. About scene
const aboutWrap    = document.getElementById('about-wrap');
const aboutContent = document.getElementById('aboutContent');


function onPinnedScroll() {
  const sy = window.scrollY;
  const wh = window.innerHeight;

  // Scene 1, Statement: subtle drift while next section slides on top
  const SLIDE_START = 0.6;
  const stmtP = stmtWrap ? sceneProg(stmtWrap) : 0;
  const slideP = clamp01((stmtP - SLIDE_START) / (1 - SLIDE_START));
  const slideE = Math.pow(slideP, 1.6);

  if (stmtWrap && stmtContent) {
    const inP = approachInP(stmtWrap, 1.3);
    const delayedIn = clamp01((inP - 0.08) / 0.92);
    const _in = 1 - Math.pow(1 - delayedIn, 2);
    const scale  = (0.70 + _in * 0.30) * (1 - slideE * 0.08);
    const transY = (1 - _in) * 60 - slideE * 40;

    stmtContent.style.opacity   = _in;
    stmtContent.style.transform = `translateY(${transY.toFixed(1)}px) scale(${scale.toFixed(3)})`;

    stmtDecor.forEach(({ el, speed, baseY }) => {
      const drift = slideE * speed * 0.5;
      el.style.opacity   = _in * (el.dataset.baseOpacity || 1);
      el.style.transform = `translateY(${(baseY - drift).toFixed(1)}px)`;
    });

    // The word changes with scroll position instead of on a timer: the visitor
    // has control over the message and can move backwards through each idea.
    const wordIndex = stmtP < 0.22 ? 0 : stmtP < 0.44 ? 1 : 2;
    setStatementWord(wordIndex);
  }

  // Scene 2, Process: fade the background as Work approaches. Its slide-in
  // uses native sticky positioning and the overlap defined in CSS.
  if (procWrap && procSection) {
    const bgOutP = approachExitP(workPinWrap, 1.05, 0.05);
    const pr = 245;
    const pg = 245;
    const pb = 242;
    procSection.style.background = '';
  }
}

function onWorkScroll() {
  if (!workPinWrap || !workCardEls.length) return;
  const staticLayout = window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rect = workPinWrap.getBoundingClientRect();
  const total = Math.max(1, workPinWrap.offsetHeight - window.innerHeight);
  const progress = clamp01(-rect.top / total);
  // Keep the first project still for a full viewport after the section pins.
  const hold = window.innerHeight * 0.9;
  const travel = Math.max(1, total * 0.75 - hold);
  const rawPosition = clamp01((-rect.top - hold) / travel) * (workCardEls.length - 1);
  const current = Math.floor(rawPosition);
  const fraction = rawPosition - current;
  // Hold each project in place, then move to the next within the middle of
  // the interval. The tracks share this position so images and text stay aligned.
  const transition = clamp01((fraction - 0.32) / 0.36);
  const eased = transition * transition * (3 - 2 * transition);
  const position = Math.min(workCardEls.length - 1, current + eased);
  const activeIndex = Math.min(workCardEls.length - 1, Math.round(position));
  workCardEls.forEach((slide, index) => {
    const active = index === activeIndex;
    [slide.description, slide.image, slide.title].forEach((item) => {
      item.style.transform = `translate3d(0, ${(index - position) * 100}%, 0)`;
      item.setAttribute('aria-hidden', String(!active));
    });
    slide.description.style.pointerEvents = active ? 'auto' : 'none';
    slide.description.querySelector('a').tabIndex = active ? 0 : -1;
  });
  if (workProgressEl) workProgressEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(workCardEls.length).padStart(2, '0')}`;
}

function onAboutScroll() {
  const sy = window.scrollY;
  const wh = window.innerHeight;

  if (aboutWrap && aboutContent) {
    const inP  = approachInP(aboutWrap, 0.90);
    const d    = clamp01((inP - 0.08) / 0.92);
    const ease = 1 - Math.pow(1 - d, 2);
    aboutContent.style.opacity   = ease;
    aboutContent.style.transform = `translateY(${((1 - ease) * 28).toFixed(1)}px)`;
  }

  if (workExitStarsEl && workPinWrap) {
    const rect   = workPinWrap.getBoundingClientRect();
    const workGP = clamp01(-rect.top / (workPinWrap.offsetHeight - wh));
    const exitP  = clamp01((workGP - 0.78) / 0.22);
    const aboutP = aboutWrap ? sceneProg(aboutWrap) : 0;
    const aboutInP = clamp01(aboutP / 0.35);
    const starsOp = Math.max(0, Math.min(0.9, exitP * 3 * (1 - aboutInP * 1.4)));
    workExitStarsEl.style.opacity = starsOp;
    workExitStarItems.forEach(({ el, speed }) => {
      el.style.opacity   = starsOp;
      el.style.transform = `translateY(${(-(sy * speed) % wh).toFixed(1)}px)`;
    });
  }
}

function onScroll() {
  onHeroScroll();
  onPinnedScroll();
  onWorkScroll();
  onAboutScroll();

}

/* Auto-scroll past the "My projects" title screen.
   Triggers: (a) when the user lands on the title and stops scrolling for ~400ms,
   (b) when they click the "Work" nav item. Uses a custom JS animation with
   adjustable duration so the scroll feels slow and deliberate, not abrupt. */
const _prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const WORK_AUTOSCROLL_DURATION = 1800; // ms, slower, more cinematic
let workIdleTimer = null;
let workAutoScrolling = false;

function smoothScrollToY(targetY, duration) {
  const startY    = window.scrollY;
  const distance  = targetY - startY;
  if (Math.abs(distance) < 2) return;
  const startTime = performance.now();
  workAutoScrolling = true;
  function step(now) {
    if (!workAutoScrolling) return; // aborted (user took over)
    const elapsed  = now - startTime;
    const t        = Math.min(elapsed / duration, 1);
    // ease-out cubic: responsive immediate start, gentle deceleration into
    // the destination. The previous in-out cubic felt sluggish at the start
    // (no perceived response to the click for the first ~200ms).
    const eased    = 1 - Math.pow(1 - t, 3);
    window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step);
    else workAutoScrolling = false;
  }
  requestAnimationFrame(step);
}

// Cancel the programmatic scroll if the user manually takes over.
let workNavPhase2Timer = null;
['wheel','touchstart','keydown'].forEach(evt => {
  window.addEventListener(evt, () => {
    if (workAutoScrolling) workAutoScrolling = false;
    // Also cancel a pending click-initiated Phase 2 if the user grabs scroll.
    if (workNavPhase2Timer) { clearTimeout(workNavPhase2Timer); workNavPhase2Timer = null; }
  }, { passive: true });
});

function scheduleWorkAutoScrollCheck() {
  if (!workPinWrap || _prefersReducedMotion) return;
  if (workAutoScrolling) return; // don't re-trigger during our own programmatic scroll
  if (workNavPhase2Timer) return; // a click-initiated Phase 2 is already scheduled
  clearTimeout(workIdleTimer);
  workIdleTimer = setTimeout(checkWorkAutoScroll, 400);
}

function checkWorkAutoScroll() {
  if (!workPinWrap || _prefersReducedMotion || workAutoScrolling) return;
  const rect = workPinWrap.getBoundingClientRect();
  const wh   = window.innerHeight;
  // Are we currently parked on the title area? (wrap top near or just past viewport top,
  // and we're within the first ~8% of the wrap, i.e. still on the title, not into cards.)
  const inTitle = rect.top <= 0 && rect.top > -(workPinWrap.offsetHeight - wh) * 0.08;
  if (!inTitle) return;
  triggerWorkAutoScroll();
}

function triggerWorkAutoScroll() {
  if (!workPinWrap || _prefersReducedMotion) return;
  const totalScroll = workPinWrap.offsetHeight - window.innerHeight;
  const target      = workPinWrap.offsetTop + totalScroll * 0.12;
  smoothScrollToY(target, WORK_AUTOSCROLL_DURATION);
}

// Hook the "Work" nav item, two-phase scroll:
//
//   PHASE 1: native browser smooth-scroll to the top of the work pin-wrap
//            (the "My projects" title). Same mechanism, speed and easing as
//            the other homepage anchors.
//
//   PAUSE:   ~1.8s on the title before advancing, deliberate beat, feels
//            intentional. Total click → first project ≈ 2.4s.
//
//   PHASE 2: fast smooth-scroll past the title to the first project card.
//            Short duration (~700ms) so the advance feels snappy, not the
//            slow cinematic 1.8s used by the idle auto-scroll.
const WORK_NAV_PHASE2_DELAY    = 1300; // ms to wait on the title before advancing
const WORK_NAV_PHASE2_DURATION = 700;  // ms duration of the advance itself
const workNavItem = document.querySelector('[data-nav="work"]');
if (workNavItem && workPinWrap) {
  workNavItem.addEventListener('click', (event) => {
    event.preventDefault();
    history.replaceState(null, '', '#work');
    window.scrollTo({ top: workPinWrap.offsetTop, behavior: 'smooth' });
  });
}

// Init hidden states
if (stmtContent) { stmtContent.style.opacity = '0'; stmtContent.style.transform = 'translateY(30px) scale(1)'; }
if (aboutContent) { aboutContent.style.cssText = 'opacity:0;transform:translateY(28px);will-change:opacity,transform;'; }
stmtDecor.forEach(d => { d.el.style.opacity = '0'; });

window.addEventListener('scroll', onScroll, { passive: true });

// Once the visitor pauses, gently settle on the nearest project. The visitor
// can interrupt immediately, and the first and final sections remain free.
let projectSnapTimer = null;
let projectSnapFrame = null;
let projectSnapLastY = window.scrollY;
let projectSnapDirection = 1;
function cancelProjectSnap() {
  clearTimeout(projectSnapTimer);
  if (projectSnapFrame !== null) cancelAnimationFrame(projectSnapFrame);
  projectSnapFrame = null;
}
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(type => {
  window.addEventListener(type, cancelProjectSnap, { passive: true });
});
function scheduleProjectSnap() {
  if (projectSnapFrame !== null || workAutoScrolling || window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const deltaY = window.scrollY - projectSnapLastY;
  if (Math.abs(deltaY) > 0.1) projectSnapDirection = Math.sign(deltaY);
  projectSnapLastY = window.scrollY;
  clearTimeout(projectSnapTimer);
  projectSnapTimer = setTimeout(() => {
    const rect = workPinWrap.getBoundingClientRect();
    const total = Math.max(1, workPinWrap.offsetHeight - window.innerHeight);
    const hold = window.innerHeight * 0.9;
    const travel = Math.max(1, total * 0.75 - hold);
    const distance = -rect.top;
    if (distance <= hold || distance >= hold + travel) return;
    const position = (distance - hold) / travel * (workCardEls.length - 1);
    const index = projectSnapDirection > 0 ? Math.ceil(position - 0.01) : Math.floor(position + 0.01);
    const target = window.scrollY + rect.top + hold + travel * index / (workCardEls.length - 1);
    const start = window.scrollY;
    const delta = target - start;
    if (Math.abs(delta) < 2) return;
    const duration = Math.min(650, Math.max(300, Math.abs(delta) * 0.55));
    const started = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo({ top: start + delta * eased, behavior: 'instant' });
      projectSnapFrame = t < 1 ? requestAnimationFrame(step) : null;
    };
    projectSnapFrame = requestAnimationFrame(step);
  }, 200);
}
window.addEventListener('scroll', scheduleProjectSnap, { passive: true });
onScroll();

/* ─── 4. REVEAL OBSERVER ──────────────────────────────────────────────── */
const REVEAL_SELECTORS = [
  '.reveal',
  '.stagger-group',
  '.reveal-heading',
  '.reveal-eyebrow',
  '.reveal-pill',
].join(',');

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(REVEAL_SELECTORS).forEach(el => revealObs.observe(el));

/* ─── 5. NAV OBSERVER ─────────────────────────────────────────────────── */
const navItems = document.querySelectorAll('.nav-item[data-nav]');
function setActiveNav(id) {
  navItems.forEach((item) => {
    const dot = item.querySelector('.nav-dot');
    const isActive = item.dataset.nav === id;
    item.classList.toggle('active', isActive);
    if (dot) dot.style.display = isActive ? 'inline' : 'none';
  });
}
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const navId = entry.target.getAttribute('data-nav-section');
      if (navId) setActiveNav(navId);
    }
  });
}, { threshold: 0.35 });
document.querySelectorAll('[data-nav-section]').forEach(el => sectionObs.observe(el));

// Initial: light up first 3 hero letters once fonts load so it never feels blank
window.addEventListener('load', onHeroScroll);

/* ─── 6. PAGE TRANSITION ─────────────────────────────────────────────────── */
const pageOverlay      = document.getElementById('pageOverlay');
const pageOverlayLabel = document.getElementById('pageOverlayLabel');

function navigateWithTransition(href, label) {
  if (!pageOverlay) { window.location.href = href; return; }
  if (pageOverlayLabel && label) pageOverlayLabel.textContent = label;
  pageOverlay.classList.add('active');
  setTimeout(() => { window.location.href = href; }, 900);
}

// Map of link slugs to readable labels for the overlay
const TRANSITION_LABELS = {
  'work/pwc-bridge/':       'PwC Bridge',
  'work/data-point-collector/': 'Data Point Collector',
  'work/hey-honey/':        'Hey Honey',
  'work/certifaction/':     'Certifaction',
  'work/share-your-bag/':   'Share Your Bag',
  'work/illustrations.html':'Illustrations',
};

// Intercept any same-origin link that points into /work/
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="work/"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (!href) return;
  if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const label = TRANSITION_LABELS[href] ||
    (a.querySelector('.project-title')?.textContent.trim()) ||
    'Loading';
  navigateWithTransition(href, label);
});
