/* Services panel: hover opens it on desktop (CSS), a click opens it everywhere,
   Escape or a click outside closes it. In the phone menu it works as an accordion. */
(() => {
  const dd = document.querySelector('.dd');
  if (!dd) return;
  const btn = dd.querySelector('.dd__btn');
  const set = open => { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(!dd.classList.contains('open')));
  // after a pick, keep the panel shut until the pointer leaves, so hover does not hold it open
  dd.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { set(false); dd.classList.add('shut'); }));
  dd.addEventListener('mouseleave', () => dd.classList.remove('shut'));
  document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dd.classList.contains('open')) { set(false); btn.focus(); }
  });
})();
