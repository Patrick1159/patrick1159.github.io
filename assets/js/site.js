// Play the paper videos only while they are on screen; respect reduced-motion and hidden tabs.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const vids = document.querySelectorAll('.media video');
  if (!vids.length) return;
  const seen = new Set();
  const sync = () => vids.forEach(v => (seen.has(v) && !reduce.matches && !document.hidden) ? v.play().catch(() => {}) : v.pause());
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); sync(); });
    vids.forEach(v => io.observe(v));
  }
  document.addEventListener('visibilitychange', sync);
})();
