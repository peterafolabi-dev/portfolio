// short project clips: each loads only when it is close, and plays only while it can be seen
const conn = (navigator as any).connection;
const saver = !!conn && (conn.saveData || ['slow-2g', '2g'].includes(conn.effectiveType));
if (!saver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src!; v.muted = true; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '80px', threshold: 0.2 });
  document.querySelectorAll<HTMLVideoElement>('video.clip').forEach((v) => io.observe(v));
}
