import { useEffect, useRef } from 'react';

const COUNT = 31;
const conn = (typeof navigator !== 'undefined' ? (navigator as any).connection : undefined) as { saveData?: boolean; effectiveType?: string } | undefined;
/** Slow links load fewer frames (never different-shaped ones): Data Saver or 2G -> every 4th, 3G -> every 2nd. */
const step = !conn ? 1 : conn.saveData === true || ['slow-2g', '2g'].includes(conn.effectiveType ?? '') ? 4 : conn.effectiveType === '3g' ? 2 : 1;
const small = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 767px)').matches;
const src = (i: number) => `/img/${small ? 'turn-s' : 'turn'}/${String(i + 1).padStart(3, '0')}.webp`;

/** Scroll-scrubbed head turn (31 frames, built by scripts/make-turn.py) that plays while the hero is on screen, then fades back. */
export default function SeqBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const cx = cv.getContext('2d');
    if (!cx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames: HTMLImageElement[] = [];
    let last = -1;
    let ready = false;

    // Retina-sharp drawing: the canvas backing store is sized to its CSS box x devicePixelRatio,
    // and each frame is drawn with "cover" scaling at that resolution (no CSS up-scaling of a small bitmap).
    let dpr = 1, cw = 0, ch = 0;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      cw = Math.max(1, Math.round(r.width * dpr));
      ch = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      last = -1;
    };
    const draw = (i: number) => {
      const ok = (k: number) => !!(frames[k]?.complete && frames[k].naturalWidth);
      let lo = i, hi = i;
      while (lo > 0 && !ok(lo)) lo--;
      while (hi < COUNT - 1 && !ok(hi)) hi++;
      i = ok(lo) && (!ok(hi) || i - lo <= hi - i) ? lo : hi;
      const im = frames[i];
      if (!im || !im.naturalWidth || i === last) return;
      last = i;
      // Desktop: the figure fills the right side, anchored to the bottom edge so the torso runs off-screen (nothing
      // fades but the empty wall above the cap). Mobile keeps the cover crop. A light colour grade adds richness.
      const wide = innerWidth >= 768 && im.naturalWidth > im.naturalHeight;
      const scale = wide ? Math.max((ch * 0.93) / im.naturalHeight, cw / im.naturalWidth) : Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      cx.globalCompositeOperation = 'source-over';
      cx.clearRect(0, 0, cw, ch);
      const w = im.naturalWidth * scale, h = im.naturalHeight * scale;
      const x0 = wide ? Math.min(0, Math.max(cw - w, cw * 0.55 - 0.57 * w)) : (cw - w) * 0.5; // keep the subject (about 57% across the frame) near the middle of the canvas
      const y0 = wide ? ch - h : (ch - h) * 0.5;
      cx.imageSmoothingEnabled = true;
      cx.imageSmoothingQuality = 'high';
      cx.filter = 'brightness(.9) contrast(1.1) saturate(1.12)';
      cx.drawImage(im, x0, y0, w, h);
      cx.filter = 'none';
      if (wide) {
        cx.globalCompositeOperation = 'destination-in';
        const g = cx.createLinearGradient(0, y0, 0, y0 + h * 0.2); // fade only the empty wall above the cap
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        cx.fillStyle = g; cx.fillRect(0, 0, cw, ch);
        cx.globalCompositeOperation = 'source-over';
      }
    };
    // The turn plays over the hero only: past that the canvas is a faint backdrop, so extra frames would be wasted data.
    const progress = () => Math.min(1, Math.max(0, scrollY / Math.max(1, innerHeight * 0.8)));
    const update = () => {
      // After the hero the portrait sinks to a barely-there backdrop so it never competes with section content (e.g. the About portrait).
      cv.style.opacity = String(Math.max(0.06, 1 - (scrollY / Math.max(1, innerHeight * 0.8)) * 0.94));
      if (ready) draw(reduce ? 0 : Math.round(progress() * (COUNT - 1)));
    };

    for (let i = 0; i < COUNT; i++) { const im = new Image(); im.decoding = 'async'; frames.push(im); }
    const all = Array.from({ length: COUNT }, (_, i) => i);
    const wanted = reduce ? [0] : all.filter((i) => i % step === 0); // reduced motion only ever shows the first frame
    const state = new Map<number, 'loading' | 'done'>();
    let dead = false;
    const target = () => Math.round(progress() * (COUNT - 1));
    // Frame 0 first, then whichever missing frame is closest to where the reader is scrolling now,
    // so a fast scroll up or down lands on real frames instead of a far-away coarse one.
    const nextFrame = () => {
      if (!state.has(0)) return 0;
      const t = target();
      let best = -1, bd = 1e9;
      for (const i of wanted) { if (state.has(i)) continue; const d = Math.abs(i - t); if (d < bd) { bd = d; best = i; } }
      return best;
    };
    const pump = () => {
      if (dead) return;
      const i = nextFrame();
      if (i < 0) return;
      state.set(i, 'loading');
      const im = frames[i];
      im.onload = im.onerror = () => { state.set(i, 'done'); if (i === 0) ready = true; update(); pump(); };
      im.src = src(i);
    };
    const start = () => { for (let k = 0; k < 6; k++) pump(); };
    pump();
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });

    const onResize = () => { fit(); update(); };
    fit();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', onResize);
    return () => { dead = true; removeEventListener('scroll', update); removeEventListener('resize', onResize); };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-30 hidden bg-[radial-gradient(40%_55%_at_72%_58%,rgba(255,110,50,.22),transparent_70%),radial-gradient(30%_40%_at_90%_20%,rgba(61,224,197,.10),transparent_70%)] md:block" />
      <canvas
        ref={ref}
        role="img"
        aria-label="Portrait of Afolabi Peter, animated as you scroll"
        className="fixed inset-y-0 right-0 -z-20 h-full w-full md:w-[68%] md:[mask-image:linear-gradient(90deg,transparent,#000_28%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,11,.8),rgba(9,9,11,.3)_50%,rgba(9,9,11,0)),linear-gradient(transparent_75%,rgba(9,9,11,.4))] max-md:bg-[linear-gradient(rgba(9,9,11,.35),rgba(9,9,11,.12)_22%,rgba(9,9,11,.82)_52%,rgba(9,9,11,.94))]"
      />
    </>
  );
}
