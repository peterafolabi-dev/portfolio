import { useEffect, useRef } from 'react';
import { chooseFrameSet, frameStep, heroOpacity, wantedFrameIndexes, type FrameSet, type NetworkHints } from '../lib/frameLoading';

const COUNT = 190;
type ConnectionInfo = NetworkHints & { addEventListener?: (type: string, listener: () => void) => void; removeEventListener?: (type: string, listener: () => void) => void };
type FrameState = 'loading' | 'done' | 'failed';

/** Full-screen scroll-scrubbed image sequence behind the page. */
export default function SeqBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const ctx = context;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
    const getStep = () => frameStep((navigator as Navigator & { connection?: NetworkHints }).connection);
    const getFrameSet = (currentStep: number) => chooseFrameSet(document.documentElement.clientWidth || innerWidth, currentStep);
    let reduce = motion.matches;
    let step = getStep();
    let activeSet = getFrameSet(step);
    let frames = Array.from({ length: COUNT }, () => new Image());
    let last = -1;
    let ready = false;
    let started = document.readyState === 'complete';
    let dead = false;
    let generation = 0;
    let paintFrame = 0;
    let dpr = 1, cw = 0, ch = 0;
    let states = new Map<number, FrameState>();
    let wanted = wantedFrameIndexes(COUNT, step, reduce);

    function fit() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      cw = Math.max(1, Math.round(rect.width * dpr));
      ch = Math.max(1, Math.round(rect.height * dpr));
      if (canvas!.width !== cw || canvas!.height !== ch) { canvas!.width = cw; canvas!.height = ch; }
      last = -1;
    }

    function progress() {
      const max = document.documentElement.scrollHeight - innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    }

    function target() { return reduce ? 0 : Math.round(progress() * (COUNT - 1)); }

    function releaseFarFrames(current: number) {
      const maxCached = activeSet === 'seq-hd' ? 8 : activeSet === 'seq-s' ? 14 : 10;
      const loaded = [...states.entries()].filter(([, status]) => status === 'done');
      loaded.sort(([a], [b]) => Math.abs(a - current) - Math.abs(b - current));
      for (const [index] of loaded.slice(maxCached)) {
        if (index === 0) continue;
        const image = frames[index];
        image.onload = null;
        image.onerror = null;
        image.removeAttribute('src');
        frames[index] = new Image();
        states.delete(index);
      }
    }

    function draw(requested: number) {
      const isLoaded = (index: number) => !!(frames[index]?.complete && frames[index].naturalWidth);
      let low = requested, high = requested;
      while (low > 0 && !isLoaded(low)) low--;
      while (high < COUNT - 1 && !isLoaded(high)) high++;
      const index = isLoaded(low) && (!isLoaded(high) || requested - low <= high - requested) ? low : high;
      const image = frames[index];
      if (!image || !image.naturalWidth || index === last) return;
      last = index;

      const wide = innerWidth >= 768 && image.naturalWidth > image.naturalHeight;
      const scale = wide ? Math.max((ch * 0.93) / image.naturalHeight, cw / image.naturalWidth) : Math.max(cw / image.naturalWidth, ch / image.naturalHeight);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, cw, ch);
      const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
      const x = wide ? Math.min(0, Math.max(cw - width, cw * 0.55 - 0.57 * width)) : (cw - width) * 0.5;
      const y = wide ? ch - height : (ch - height) * 0.5;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.filter = 'brightness(.9) contrast(1.1) saturate(1.12)';
      ctx.drawImage(image, x, y, width, height);
      ctx.filter = 'none';
      if (wide) {
        ctx.globalCompositeOperation = 'destination-in';
        const gradient = ctx.createLinearGradient(0, y, 0, y + height * 0.2);
        gradient.addColorStop(0, 'rgba(0,0,0,0)');
        gradient.addColorStop(1, 'rgba(0,0,0,1)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, cw, ch);
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    function update() {
      paintFrame = 0;
      if (dead) return;
      canvas!.style.opacity = String(heroOpacity(scrollY, innerHeight, reduce));
      const current = target();
      if (!reduce) releaseFarFrames(current);
      if (ready) draw(current);
      pump();
    }

    function scheduleUpdate() {
      if (!paintFrame) paintFrame = requestAnimationFrame(update);
    }

    function pump() {
      if (dead) return;
      const active = [...states.values()].filter((state) => state === 'loading').length;
      const capacity = !started ? 1 : reduce ? 1 : step === 1 ? 6 : 2;
      if (active >= capacity) return;
      let next = -1;
      if (!states.has(0)) next = 0;
      else {
        const current = target();
        let distance = Number.POSITIVE_INFINITY;
        for (const index of wanted) {
          if (states.has(index)) continue;
          const candidate = Math.abs(index - current);
          if (candidate < distance) { next = index; distance = candidate; }
        }
      }
      if (next < 0) return;

      const index = next;
      const requestGeneration = generation;
      const image = frames[index];
      states.set(index, 'loading');
      const finish = (ok: boolean) => {
        if (dead || requestGeneration !== generation || frames[index] !== image) return;
        states.set(index, ok ? 'done' : 'failed');
        ready = [...states.values()].some((state) => state === 'done');
        if (ok) { scheduleUpdate(); }
        pump();
      };
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.decoding = 'async';
      image.src = `/img/${activeSet}/${String(index + 1).padStart(3, '0')}.jpg`;

      // Fill remaining slots only for regular motion; reduced motion requests a single poster frame.
      if (active < capacity - 1) pump();
    }

    function resetSequence(nextReduce: boolean, nextStep: number, nextSet: FrameSet) {
      if (nextReduce === reduce && nextStep === step && nextSet === activeSet) return;
      generation++;
      reduce = nextReduce;
      step = nextStep;
      activeSet = nextSet;
      for (const image of frames) {
        image.onload = null;
        image.onerror = null;
        image.removeAttribute('src');
      }
      frames = Array.from({ length: COUNT }, () => new Image());
      states = new Map();
      wanted = wantedFrameIndexes(COUNT, step, reduce);
      ready = false;
      last = -1;
      pump();
      scheduleUpdate();
    }

    function onResize() {
      fit();
      const nextStep = getStep();
      resetSequence(motion.matches, nextStep, getFrameSet(nextStep));
      scheduleUpdate();
    }
    function onConnectionChange() {
      const nextStep = getStep();
      resetSequence(motion.matches, nextStep, getFrameSet(nextStep));
    }
    function onMotionChange() {
      const nextStep = getStep();
      resetSequence(motion.matches, nextStep, getFrameSet(nextStep));
    }
    function start() { started = true; pump(); }

    fit();
    pump(); // Load one poster immediately; progressively add frames after the page load event.
    if (!started) addEventListener('load', start, { once: true });
    addEventListener('scroll', scheduleUpdate, { passive: true });
    addEventListener('resize', onResize);
    motion.addEventListener('change', onMotionChange);
    connection?.addEventListener?.('change', onConnectionChange);
    scheduleUpdate();

    return () => {
      dead = true;
      cancelAnimationFrame(paintFrame);
      removeEventListener('load', start);
      removeEventListener('scroll', scheduleUpdate);
      removeEventListener('resize', onResize);
      motion.removeEventListener('change', onMotionChange);
      connection?.removeEventListener?.('change', onConnectionChange);
      for (const image of frames) { image.onload = null; image.onerror = null; image.removeAttribute('src'); }
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-30 hidden bg-[radial-gradient(40%_55%_at_72%_58%,rgba(255,110,50,.22),transparent_70%),radial-gradient(30%_40%_at_90%_20%,rgba(61,224,197,.10),transparent_70%)] md:block" />
      <canvas ref={ref} aria-hidden="true" className="fixed inset-y-0 right-0 -z-20 h-full w-full md:w-[68%] md:[mask-image:linear-gradient(90deg,transparent,#000_28%)]" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,11,.8),rgba(9,9,11,.3)_50%,rgba(9,9,11,0)),linear-gradient(transparent_75%,rgba(9,9,11,.4))] max-md:bg-ink/35" />
    </>
  );
}
