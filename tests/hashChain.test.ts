import { describe, expect, it } from 'vitest';
import { sealAll, verifyChain } from '../src/lib/hashChain';

const sample = [
  { memo: 'sale', kobo: 10_000 },
  { memo: 'restock', kobo: -4_000 },
  { memo: 'transfer', kobo: 3_000 },
  { memo: 'transport', kobo: -1_000 },
];

describe('sequential ledger hash verification', () => {
  it('checks the first entry against the genesis hash and propagates broken links', async () => {
    const sealed = await sealAll(sample);
    const tampered = sample.map((item) => ({ ...item }));
    tampered[0].kobo += 1_00;

    expect(await verifyChain(sealed, tampered)).toEqual(['changed', 'link', 'link', 'link']);
  });

  it('marks the middle edit and all later entries as broken links', async () => {
    const sealed = await sealAll(sample);
    const tampered = sample.map((item) => ({ ...item }));
    tampered[1].memo = 'changed restock';

    expect(await verifyChain(sealed, tampered)).toEqual(['ok', 'changed', 'link', 'link']);
  });

  it('marks only a final-entry edit as changed', async () => {
    const sealed = await sealAll(sample);
    const tampered = sample.map((item) => ({ ...item }));
    tampered[3].kobo -= 100;

    expect(await verifyChain(sealed, tampered)).toEqual(['ok', 'ok', 'ok', 'changed']);
  });

  it('reseals edited entries into a valid new chain while retaining a changed fingerprint', async () => {
    const original = await sealAll(sample);
    const edited = sample.map((item) => ({ ...item }));
    edited[1].kobo -= 100;
    const resealed = await sealAll(edited);

    expect(await verifyChain(resealed, edited)).toEqual(['ok', 'ok', 'ok', 'ok']);
    expect(resealed.at(-1)?.hash).not.toBe(original.at(-1)?.hash);
  });

  it('rejects mismatched entry counts', async () => {
    const sealed = await sealAll(sample);
    await expect(verifyChain(sealed, sample.slice(1))).rejects.toThrow('same number of entries');
  });
});
