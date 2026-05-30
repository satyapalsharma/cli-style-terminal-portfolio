/**
 * Tests for history utilities.
 */

import { addToHistory, historyBackward, historyForward } from '@/lib/history';
import type { HistoryEntry } from '@/types/navigation';

describe('history utilities', () => {
  const makeEntry = (command: string): Omit<HistoryEntry, 'timestamp'> => ({
    command,
    result: { success: true, output: '' },
  });

  it('adds entries to history', () => {
    const history: HistoryEntry[] = [];
    const updated = addToHistory(history, makeEntry('help'));
    expect(updated).toHaveLength(1);
    expect(updated[0].command).toBe('help');
  });

  it('respects max history size', () => {
    const history: HistoryEntry[] = [];
    let updated = history;
    for (let i = 0; i < 150; i++) {
      updated = addToHistory(updated, makeEntry(`cmd ${i}`));
    }
    expect(updated).toHaveLength(100);
  });

  it('navigates backward', () => {
    const history = [makeEntry('a'), makeEntry('b'), makeEntry('c')].map((e) => ({ ...e, timestamp: 1 } as HistoryEntry));
    const { entry, index } = historyBackward(history, 2);
    expect(entry?.command).toBe('b');
    expect(index).toBe(1);
  });

  it('navigates forward', () => {
    const history = [makeEntry('a'), makeEntry('b'), makeEntry('c')].map((e) => ({ ...e, timestamp: 1 } as HistoryEntry));
    const { entry, index } = historyForward(history, 0);
    expect(entry?.command).toBe('b');
    expect(index).toBe(1);
  });
});
