import { describe, expect, it } from 'vitest';
import { chooseFrameSet, frameStep, heroOpacity, wantedFrameIndexes } from '../src/lib/frameLoading';

describe('hero frame loading policy', () => {
  it('uses a conservative sample when connection details are unavailable', () => {
    expect(frameStep()).toBe(4);
    expect(wantedFrameIndexes(190, frameStep(), false)).toHaveLength(49);
  });

  it('loads fewer frames when data saver or a slow connection is reported', () => {
    expect(frameStep({ saveData: true, effectiveType: '4g' })).toBe(8);
    expect(frameStep({ effectiveType: '2g' })).toBe(8);
    expect(frameStep({ effectiveType: '3g' })).toBe(4);
  });

  it('uses the full sequence only for a reported fast connection', () => {
    expect(frameStep({ effectiveType: '4g', downlink: 10 })).toBe(1);
    expect(wantedFrameIndexes(190, 1, false)).toHaveLength(190);
  });

  it('selects a single poster frame when motion is reduced', () => {
    expect(wantedFrameIndexes(190, 1, true)).toEqual([0]);
    expect(heroOpacity(0, 800, true)).toBe(1);
    expect(heroOpacity(2_000, 800, true)).toBe(1);
  });

  it('keeps the normal scroll fade when motion is allowed', () => {
    expect(heroOpacity(0, 800, false)).toBe(1);
    expect(heroOpacity(640, 800, false)).toBeCloseTo(0.06);
  });

  it('selects only the matching responsive asset set', () => {
    expect(chooseFrameSet(390, 1)).toBe('seq-s');
    expect(chooseFrameSet(900, 4)).toBe('seq');
    expect(chooseFrameSet(1440, 1)).toBe('seq-hd');
  });
});
