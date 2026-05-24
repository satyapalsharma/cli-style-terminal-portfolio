/**
 * History management utilities.
 */

import type { HistoryEntry } from '@/types/navigation';

const MAX_HISTORY = 100;

/**
 * Add an entry to the history array, maintaining max size.
 */
export function addToHistory(
  history: HistoryEntry[],
  entry: Omit<HistoryEntry, 'timestamp'>,
): HistoryEntry[] {
  const newEntry: HistoryEntry = {
    ...entry,
    timestamp: Date.now(),
  };
  const updated = [...history, newEntry];
  return updated.slice(-MAX_HISTORY);
}

/**
 * Navigate forward in history.
 */
export function historyForward(
  history: HistoryEntry[],
  currentIndex: number,
): { entry: HistoryEntry | null; index: number } {
  if (currentIndex < history.length - 1) {
    const nextIndex = currentIndex + 1;
    return { entry: history[nextIndex], index: nextIndex };
  }
  return { entry: null, index: currentIndex };
}

/**
 * Navigate backward in history.
 */
export function historyBackward(
  history: HistoryEntry[],
  currentIndex: number,
): { entry: HistoryEntry | null; index: number } {
  if (currentIndex > 0) {
    const prevIndex = currentIndex - 1;
    return { entry: history[prevIndex], index: prevIndex };
  }
  return { entry: null, index: currentIndex };
}
