const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conn = (navigator as any).connection;
const saver = !!conn && (conn.saveData || ['slow-2g', '2g'].includes(conn.effectiveType));

// clips load only when they are close, and play only while they can be seen
if (!still && !saver) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src!; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '120px' });
  document.querySelectorAll<HTMLVideoElement>('video.clip').forEach((v) => io.observe(v));
}

// my portrait: turns from side to side by itself
const face = document.getElementById('face') as HTMLCanvasElement | null;
if (face) {
  const cx = face.getContext('2d')!, N = 190, every = still ? N : saver ? 10 : innerWidth < 800 ? 4 : 2, im: HTMLImageElement[] = [];
  let shown = -1, seen = true, pos = 0, dir = 1, last = 0, wait = 2500;
  const count = Math.ceil(N / every);
  const draw = (k: number) => { while (k > 0 && !im[k]?.naturalWidth) k--; if (k !== shown && im[k]?.naturalWidth) { shown = k; cx.drawImage(im[k], 0, 0, 480, 720); } };
  const load = (k: number) => { if (k >= count) return; const g = new Image(); im[k] = g; g.onload = () => { if (k === 0) draw(0); load(k + 1); }; g.onerror = () => load(k + 1); g.src = `/img/seq-s/${String(k * every + 1).padStart(3, '0')}.jpg`; };
  load(0);
  if (!still) {
    new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(face);
    const step = (t: number) => {
      const dt = Math.min(60, t - last); last = t;
      if (seen && im[count - 1]?.naturalWidth) { if (wait > 0) wait -= dt; else pos += (dir * dt) / 6000; if (pos > 1) { pos = 1; dir = -1; wait = 3500; } if (pos < 0) { pos = 0; dir = 1; wait = 3500; } draw(Math.round((0.5 - Math.cos(pos * Math.PI) / 2) * (count - 1))); }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
