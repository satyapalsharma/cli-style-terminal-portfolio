/**
 * Custom hook for terminal state management.
 */

'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { CommandResult } from '@/types/commands';
import type { ParsedCommand, TerminalConfig } from '@/types/terminal';
import { parseCommand } from '@/lib/parser';
import { addToHistory, historyBackward, historyForward } from '@/lib/history';
import type { HistoryEntry } from '@/types/navigation';
import { commandRegistry } from '@/commands/registry';

export interface UseTerminalReturn {
  output: CommandResult[];
  input: string;
  setInput: (value: string) => void;
  history: HistoryEntry[];
  historyIndex: number;
  config: TerminalConfig;
  executeCommand: (raw: string) => CommandResult | undefined;
  navigateHistoryUp: () => void;
  navigateHistoryDown: () => void;
  clearOutput: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function useTerminal(config: TerminalConfig): UseTerminalReturn {
  const [output, setOutput] = useState<CommandResult[]>([
    { type: 'text', text: config.welcomeMessage },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const executeCommand = useCallback(
    (raw: string) => {
      const parsed = parseCommand(raw);
      if (!parsed) return undefined;

      // Always push the prompt text result
      const promptResult: CommandResult = { type: 'text', text: '> ' + raw };
      setOutput((prev) => [...prev, promptResult]);

      if (parsed.id === 'clear') {
        setOutput([]);
        const newHistory = addToHistory(history, {
          command: parsed.raw,
          result: promptResult,
        });
        setHistory(newHistory);
        setHistoryIndex(-1);
        setInput('');
        return undefined;
      }

      // Get command and execute
      const command = commandRegistry[parsed.id];

      if (command) {
        const result = command.handler(parsed.args, parsed.flags);

        // Only push text and project-list results; defer project-detail
        if (result.type === 'text' || result.type === 'project-list') {
          setOutput((prev) => [...prev, result]);
        }
        // For project-detail, do not push yet — return it for the caller
        if (result.type === 'project-detail') {
          const newHistory = addToHistory(history, {
            command: parsed.raw,
            result: promptResult,
          });
          setHistory(newHistory);
          setHistoryIndex(-1);
          setInput('');
          return result;
        }
      }

      const newHistory = addToHistory(history, {
        command: parsed.raw,
        result: promptResult,
      });

      setHistory(newHistory);
      setHistoryIndex(-1);
      setInput('');
      return undefined;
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
