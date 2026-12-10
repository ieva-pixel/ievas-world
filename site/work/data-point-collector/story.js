(() => {
  const wrap = document.querySelector('.dpc-story');
  const stage = wrap.querySelector('.cs-pin-stage');
  const phases = [...wrap.querySelectorAll('.cs-pin-phase')];
  const frames = [...wrap.querySelectorAll('.cs-pin-frame')];
  let queued = false;
  function update() {
    queued = false;
    if (window.innerWidth <= 900 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const distance = wrap.offsetHeight - stage.offsetHeight;
    const progress = distance > 0 ? Math.max(0, Math.min(1, -wrap.getBoundingClientRect().top / distance)) : 0;
    const index = Math.min(phases.length - 1, Math.floor(progress * phases.length));
    phases.forEach((element, i) => element.classList.toggle('is-active', i === index));
    frames.forEach((element, i) => element.classList.toggle('is-active', i === index));
    const bar = wrap.querySelector('.cs-pin-progress');
    if (bar) bar.style.setProperty('--cs-pin-p', `${progress * 100}%`);
  }
  function requestUpdate() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
})();
