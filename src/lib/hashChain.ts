export interface LedgerItem {
  memo: string;
  kobo: number;
}

export interface SealedRow extends LedgerItem {
  prev: string;
  hash: string;
}

export type RowStatus = 'ok' | 'changed' | 'link';

export const GENESIS = '0'.repeat(64);

export async function seal(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function sealAll(items: readonly LedgerItem[]): Promise<SealedRow[]> {
  const rows: SealedRow[] = [];
  let previous = GENESIS;

  for (const [index, item] of items.entries()) {
    const hash = await seal(`${index + 1}|${previous}|${item.memo}|${item.kobo}`);
    rows.push({ ...item, prev: previous, hash });
    previous = hash;
  }

  return rows;
}

/** Verify each stored link and hash using the current entry values in sequence. */
export async function verifyChain(
  stored: readonly SealedRow[],
  current: readonly LedgerItem[],
): Promise<RowStatus[]> {
  if (stored.length !== current.length) throw new Error('Stored and current ledgers must have the same number of entries.');

  const statuses: RowStatus[] = [];
  let expectedPrevious = GENESIS;

  for (const [index, row] of stored.entries()) {
    if (row.prev !== expectedPrevious) {
      statuses.push('link');
    } else {
      const item = current[index];
      const hash = await seal(`${index + 1}|${expectedPrevious}|${item.memo}|${item.kobo}`);
      statuses.push(hash === row.hash ? 'ok' : 'changed');
      expectedPrevious = hash;
      continue;
    }

    // Continue from the recomputed entry hash so every downstream link is checked
    // against the chain that the current values would produce.
    const item = current[index];
    expectedPrevious = await seal(`${index + 1}|${expectedPrevious}|${item.memo}|${item.kobo}`);
  }

  return statuses;
}
