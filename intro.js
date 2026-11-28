/* ============================================================
   ilBosco — INTRO REVEAL

   The homepage loads straight in, no overlay. The <head> guard in
   index.html adds .bosco-intro (everything starts hidden); once the
   painted forest and the fonts are ready we add .bosco-go and the CSS
   plays the sequence: forest → title → manifesto → everything else.
   Timings and easing live in style.css (INTRO REVEAL).

   • Never waits more than MAX_WAIT_MS for the image.
   • Reduced motion / no JS → the guard never adds .bosco-intro.
   ============================================================ */
(function () {
  'use strict';

  const root = document.documentElement;
  if (!root.classList.contains('bosco-intro')) return;

  const HERO_IMAGE  = 'assets/hero-bosco.jpg';
  const MAX_WAIT_MS = 1500;  // start anyway if the image is slow
  const SEQUENCE_MS = 2000;  // longest delay + duration in the CSS, then clean up

  const img = new Image();
  img.src = HERO_IMAGE;
  const imageReady = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  const fontsReady = document.fonts && document.fonts.ready
    ? document.fonts.ready.catch(() => {})
    : Promise.resolve();

  Promise.race([
    Promise.all([imageReady, fontsReady]),
    new Promise((res) => setTimeout(res, MAX_WAIT_MS)),
  ]).then(() => {
    // Two frames so the hidden state is painted before transitions start.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.classList.add('bosco-go');
      setTimeout(() => root.classList.remove('bosco-intro', 'bosco-go'), SEQUENCE_MS);
    }));
  });
})();
