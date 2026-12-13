/* A quiet companion to the native cursor; never captures input. */
(() => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const fish = document.createElement('img');
  fish.src = new URL('images/cursor-fish.svg?v=20261207-final', document.currentScript.src).href;
  fish.alt = ''; fish.setAttribute('aria-hidden', 'true');
  fish.draggable = false; fish.className = 'cursor-fish';
  document.body.append(fish);
  // Native dialogs sit above the document; join only the From the Heart dialog.
  const heartPopup = document.querySelector('.heart-dialog');
  if (heartPopup) {
    const placeFish = () => {
      const parent = heartPopup.open ? heartPopup : document.body;
      if (fish.parentNode !== parent) parent.append(fish);
    };
    new MutationObserver(placeFish).observe(heartPopup, { attributes: true, attributeFilter: ['open'] });
    heartPopup.addEventListener('close', placeFish);
  }
  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, visible = false;
  const enabled = () => finePointer.matches && !reducedMotion.matches &&
    !document.documentElement.classList.contains('reduce-site-motion');
  function hide() {
    visible = false; fish.classList.remove('is-visible');
    cancelAnimationFrame(frame); frame = 0;
  }
  function draw() {
    frame = 0;
    if (!enabled() || !visible) { hide(); return; }
    x += (targetX - x) * .14; y += (targetY - y) * .14;
    fish.style.transform = `translate3d(${x}px,${y}px,0)`;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > .2) frame = requestAnimationFrame(draw);
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !enabled()) { hide(); return; }
    targetX = Math.min(event.clientX + 22, innerWidth - 40);
    targetY = Math.min(event.clientY + 22, innerHeight - 40);
    if (!visible) { x = targetX; y = targetY; visible = true; fish.classList.add('is-visible'); }
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  finePointer.addEventListener('change', hide); reducedMotion.addEventListener('change', hide);
  new MutationObserver(() => { if (!enabled()) hide(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
})();
