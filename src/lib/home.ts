import './clips';
// the portrait in About turns as the reader scrolls past it
const face = document.getElementById('face') as HTMLCanvasElement | null;
const conn = (navigator as any).connection;
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches || (!!conn && (conn.saveData || ['slow-2g', '2g'].includes(conn.effectiveType)));
if (face && !quiet) {
  const cx = face.getContext('2d')!, N = 190, every = 4, im: HTMLImageElement[] = [];
  let shown = -1;
  const draw = () => {
    const r = face.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    // starts turned away and faces the reader by the time the picture is in the middle of the screen
    const t = Math.min(1, Math.max(0, (p - 0.12) / 0.33));
    let k = Math.round((95 + t * 94) / every); while (k < im.length - 1 && !im[k]?.naturalWidth) k++;
    if (k !== shown && im[k]?.naturalWidth) { shown = k; cx.drawImage(im[k], 0, 0, 480, 720); }
  };
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    for (let k = Math.floor(95 / every), i = k * every; i < N; i += every, k++) { im[k] = new Image(); im[k].onload = draw; im[k].src = `/img/seq-s/${String(i + 1).padStart(3, '0')}.jpg`; }
    addEventListener('scroll', draw, { passive: true });
  }, { rootMargin: '900px' }).observe(face);
}
