import { useEffect, useRef } from 'react';

const COUNT = 190;
const conn = (typeof navigator !== 'undefined' ? (navigator as any).connection : undefined) as { saveData?: boolean; effectiveType?: string } | undefined;
/** Data Saver and 2G get the still first frame only. 3G gets every 10th frame, everyone else every 4th. */
const still = !!conn && (conn.saveData === true || ['slow-2g', '2g'].includes(conn.effectiveType ?? ''));
const STEP = conn?.effectiveType === '3g' ? 10 : 4;
const small = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 767px)').matches;
const src = (i: number) => `/img/${small ? 'seq-s' : 'seq'}/${String(i + 1).padStart(3, '0')}.jpg`;

/** Scroll-scrubbed portrait behind the hero. It plays while the hero scrolls away, then holds as a faint backdrop. */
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
      const scale = wide ? Math.max((ch * 0.93) / im.naturalHeight, cw / im.naturalWidth) : (cw / im.naturalWidth) * (innerWidth < 768 ? 1 : Math.max(1, (ch / im.naturalHeight) / (cw / im.naturalWidth)));
      cx.globalCompositeOperation = 'source-over';
      cx.clearRect(0, 0, cw, ch);
      const w = im.naturalWidth * scale, h = im.naturalHeight * scale;
      const x0 = wide ? Math.min(0, Math.max(cw - w, cw * 0.55 - 0.57 * w)) : (cw - w) * 0.5; // keep the subject (about 57% across the frame) near the middle of the canvas
      const y0 = wide ? ch - h : innerWidth < 768 ? 58 * dpr : (ch - h) * 0.5; // phones: the whole face sits in the top half, under the bar
      cx.imageSmoothingEnabled = true;
      cx.imageSmoothingQuality = 'high';
      cx.filter = innerWidth < 768 ? 'brightness(1.06) contrast(1.06) saturate(1.12)' : 'brightness(.98) contrast(1.1) saturate(1.12)';
      cx.drawImage(im, x0, y0, w, h);
      cx.filter = 'none';
      if (wide) {
        cx.globalCompositeOperation = 'destination-in';
        const g = cx.createLinearGradient(0, y0, 0, y0 + h * 0.2); // fade only the empty wall above the cap
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        cx.fillStyle = g; cx.fillRect(0, 0, cw, ch);
        cx.globalCompositeOperation = 'source-over';
      } else if (innerWidth < 768) {
        cx.globalCompositeOperation = 'destination-in';
        const g = cx.createLinearGradient(0, y0, 0, y0 + h);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.1, 'rgba(0,0,0,1)'); g.addColorStop(.62, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = g; cx.fillRect(0, 0, cw, ch);
        cx.globalCompositeOperation = 'source-over';
      }
    };
    const progress = () => {
      return Math.min(1, Math.max(0, scrollY / Math.max(1, innerHeight * 1.05)));
    };
    const update = () => {
      // After the hero the portrait sinks to a barely-there backdrop so it never competes with section content (e.g. the About portrait).
      cv.style.opacity = String(Math.min(1, Math.max(0.06, 1 - ((scrollY - innerHeight * 0.35) / Math.max(1, innerHeight * 0.7)) * 0.94)));
      if (ready) draw(reduce ? 0 : Math.round(progress() * (COUNT - 1)));
    };

    for (let i = 0; i < COUNT; i++) { const im = new Image(); im.decoding = 'async'; frames.push(im); }
    // Frame 0 loads now. The rest wait for the first scroll, so a visitor who never scrolls never pays for them.
    const all = Array.from({ length: COUNT }, (_, i) => i);
    const wanted = reduce || still ? [0] : all.filter((i) => i % STEP === 0);
    const state = new Map<number, 'loading' | 'done'>();
    let dead = false;
    const target = () => (reduce ? 0 : Math.round(progress() * (COUNT - 1)));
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
    if (scrollY > 0) start(); else addEventListener('scroll', start, { once: true, passive: true });

    const onResize = () => { fit(); update(); };
    fit();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', onResize);
    return () => { dead = true; removeEventListener('scroll', start); removeEventListener('scroll', update); removeEventListener('resize', onResize); };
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
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,11,.8),rgba(9,9,11,.3)_50%,rgba(9,9,11,0)),linear-gradient(transparent_75%,rgba(9,9,11,.4))] max-md:bg-[linear-gradient(rgba(9,9,11,0)_35%,rgba(9,9,11,.9)_58%)]"
      />
    </>
  );
}
