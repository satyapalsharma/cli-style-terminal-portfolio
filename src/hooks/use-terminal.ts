/**
 * Custom hook for terminal state management.
 */

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { CommandResult, ParsedCommand, TerminalConfig } from '@/types/terminal';
import { parseCommand } from '@/lib/parser';
import { addToHistory, historyBackward, historyForward } from '@/lib/history';
import type { HistoryEntry } from '@/types/navigation';

export interface UseTerminalReturn {
  output: CommandResult[];
  input: string;
  setInput: (value: string) => void;
  history: HistoryEntry[];
  historyIndex: number;
  config: TerminalConfig;
  executeCommand: (raw: string) => void;
  navigateHistoryUp: () => void;
  navigateHistoryDown: () => void;
  clearOutput: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function useTerminal(config: TerminalConfig): UseTerminalReturn {
  const [output, setOutput] = useState<CommandResult[]>([
    { success: true, output: config.welcomeMessage },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const executeCommand = useCallback(
    (raw: string) => {
      const parsed = parseCommand(raw);
      if (!parsed) return;

      const result: CommandResult = {
        success: true,
        output: `Executed: ${parsed.raw}`,
      };

      if (parsed.id === 'clear') {
        result.clearScreen = true;
        result.output = '';
      }

      const newHistory = addToHistory(history, {
        command: parsed.raw,
        result,
      });

      setHistory(newHistory);
      setHistoryIndex(-1);
      setOutput((prev) => [...prev, result]);
      setInput('');
    },
    [history],
  );

  const navigateHistoryUp = useCallback(() => {
    const { entry, index } = historyBackward(history, historyIndex);
    if (entry) {
      setHistoryIndex(index);
      setInput(entry.command);
    }
  }, [history, historyIndex]);

  const navigateHistoryDown = useCallback(() => {
    const { entry, index } = historyForward(history, historyIndex);
    if (entry) {
      setHistoryIndex(index);
      setInput(entry.command);
    } else {
      setHistoryIndex(-1);
      setInput('');
    }
  }, [history, historyIndex]);

  const clearOutput = useCallback(() => {
    setOutput([]);
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return {
    output,
    input,
    setInput,
    history,
    historyIndex,
    config,
    executeCommand,
    navigateHistoryUp,
    navigateHistoryDown,
    clearOutput,
    inputRef,
  };
}
