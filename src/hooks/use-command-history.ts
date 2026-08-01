/**
 * Custom hook for command history navigation.
 */

'use client';

import { useState, useCallback } from 'react';
import type { HistoryEntry } from '@/types/navigation';
import type { CommandResult } from '@/types/commands';
import { addToHistory, historyBackward, historyForward } from '@/lib/history';

export interface UseCommandHistoryReturn {
  history: HistoryEntry[];
  currentIndex: number;
  addEntry: (command: string, result: CommandResult) => void;
  goBack: () => HistoryEntry | null;
  goForward: () => HistoryEntry | null;
  reset: () => void;
}

export function useCommandHistory(maxSize: number = 100): UseCommandHistoryReturn {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const addEntry = useCallback(
    (command: string, result: CommandResult) => {
      setHistory((prev) => {
        const updated = addToHistory(prev, { command, result });
        setCurrentIndex(updated.length - 1);
        return updated;
      });
    },
    [],
  );

  const goBack = useCallback(() => {
    const { entry, index } = historyBackward(history, currentIndex);
    if (entry) {
      setCurrentIndex(index);
      return entry;
    }
    return null;
  }, [history, currentIndex]);

  const goForward = useCallback(() => {
    const { entry, index } = historyForward(history, currentIndex);
    if (entry) {
      setCurrentIndex(index);
      return entry;
    }
    return null;
  }, [history, currentIndex]);

  const reset = useCallback(() => {
    setCurrentIndex(-1);
  }, []);

  return {
    history,
    currentIndex,
    addEntry,
    goBack,
    goForward,
    reset,
  };
}
