export interface NetworkHints {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
}

export type FrameSet = 'seq-s' | 'seq' | 'seq-hd';

export function heroOpacity(scrollY: number, viewportHeight: number, reducedMotion: boolean): number {
  if (reducedMotion) return 1;
  return Math.max(0.06, 1 - (scrollY / Math.max(1, viewportHeight * 0.8)) * 0.94);
}

export function frameStep(connection?: NetworkHints): number {
  if (!connection) return 4;
  if (connection.saveData || ['slow-2g', '2g'].includes(connection.effectiveType ?? '')) return 8;
  if (connection.effectiveType === '3g' || (connection.downlink !== undefined && connection.downlink < 2)) return 4;
  if (connection.effectiveType === '4g') return 1;
  return 4;
}

export function chooseFrameSet(width: number, step: number): FrameSet {
  if (width <= 767) return 'seq-s';
  if (step === 1 && width >= 1100) return 'seq-hd';
  return 'seq';
}

export function wantedFrameIndexes(count: number, step: number, reducedMotion: boolean): number[] {
  if (count <= 0) return [];
  if (reducedMotion) return [0];
  const indexes = Array.from({ length: count }, (_, index) => index).filter((index) => index % step === 0);
  if (indexes.at(-1) !== count - 1) indexes.push(count - 1);
  return indexes;
}
