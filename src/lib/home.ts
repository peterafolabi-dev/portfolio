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

// the headline types itself
const typed = document.querySelector<HTMLElement>('.typed');
if (typed && !still) {
  const all: string[] = JSON.parse(typed.dataset.phrases!);
  let i = 0, n = all[0].length, dir = -1;
  const tick = () => {
    n += dir; typed.textContent = all[i].slice(0, n); typed.classList.remove('idle');
    if (n === 0) { i = (i + 1) % all.length; dir = 1; return void setTimeout(tick, 220); }
    if (n === all[i].length) { dir = -1; typed.classList.add('idle'); return void setTimeout(tick, 2600); }
    setTimeout(tick, dir > 0 ? 58 : 26);
  };
  typed.classList.add('idle');
  setTimeout(tick, 2600);
}

// the bus drives in, then drives off as you scroll. The wheels turn by the distance covered.
const bus = document.getElementById('bus');
if (bus && !still) {
  const wheel = bus.querySelector<HTMLElement>('.wheel')!;
  let from = -innerWidth * 1.05, t0 = 0, shown = 0;
  const place = (x: number) => { bus.style.transform = `translate3d(${x}px,0,0)`; bus.style.setProperty('--turn', `${(x / (Math.PI * (wheel.offsetWidth || 1))) * 360}deg`); };
  const drive = () => Math.max(0, scrollY) * (innerWidth < 900 ? 0.9 : 1.15);
  const step = (t: number) => { t0 ||= t; const p = Math.min(1, (t - t0) / 1900); shown = 1 - Math.pow(1 - p, 3); place(from * (1 - shown) + drive()); if (p < 1) requestAnimationFrame(step); };
  place(from); requestAnimationFrame(step);
  addEventListener('scroll', () => { if (shown === 1 && scrollY < innerHeight * 1.6) place(drive()); }, { passive: true });
}

// my portrait turns as you scroll past it
const face = document.getElementById('face') as HTMLCanvasElement | null;
if (face) {
  const cx = face.getContext('2d')!, N = 190, every = saver || still ? 190 : 6, im: HTMLImageElement[] = [];
  const draw = () => {
    const r = face.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    let k = Math.round((p * (N - 1)) / every); while (k > 0 && !im[k]?.naturalWidth) k--;
    if (im[k]?.naturalWidth) cx.drawImage(im[k], 0, 0, 480, 720);
  };
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    for (let i = 0, k = 0; i < N; i += every, k++) { im[k] = new Image(); im[k].onload = draw; im[k].src = `/img/seq-s/${String(i + 1).padStart(3, '0')}.jpg`; }
    addEventListener('scroll', draw, { passive: true });
  }, { rootMargin: '900px' }).observe(face);
}
