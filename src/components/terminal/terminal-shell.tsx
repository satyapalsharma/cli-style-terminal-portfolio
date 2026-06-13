'use client';

import type { TerminalConfig } from '@/types/terminal';
import { CommandInput } from './command-input';
import { OutputDisplay } from './output-display';
import { useTerminal } from '@/hooks/use-terminal';
import { useState, useCallback } from 'react';
import { parseCommand } from '@/lib/parser';
import type { CommandResult } from '@/types/terminal';

interface TerminalShellProps {
  config?: Partial<TerminalConfig>;
}

export function TerminalShell({ config: configOverrides }: TerminalShellProps) {
  const defaultConfig: TerminalConfig = {
    theme: 'green',
    prompt: 'visitor@portfolio:~$',
    cursorBlink: true,
    maxHistory: 100,
    welcomeMessage: '',
    typingSpeed: 30,
  };

  const config: TerminalConfig = { ...defaultConfig, ...configOverrides };
  const terminal = useTerminal(config);

  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const handleSubmit = useCallback(
    (raw: string) => {
      if (!raw.trim()) return;

      setHistory((prev) => [...prev, raw]);
      setHistoryIndex(-1);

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

      terminal.setOutput((prev) => [...prev, result]);
      terminal.setInput('');
    },
    [terminal],
  );

  return (
    <div
      className="terminal-window h-full w-full flex flex-col font-mono text-sm"
      style={{
        backgroundColor: 'var(--terminal-bg)',
        color: 'var(--terminal-fg)',
      }}
      onClick={() => terminal.inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 px-4 py-2 border-b" style={{ borderColor: 'var(--terminal-border)' }}>
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-500" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-4 text-xs opacity-70">guest@portfolio: ~</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <OutputDisplay output={terminal.output} />
      </div>

      <div className="px-4 pb-4">
        <CommandInput
          prompt={config.prompt}
          value={terminal.input}
          history={history}
          historyIndex={historyIndex}
          onChange={terminal.setInput}
          onSubmit={handleSubmit}
          setHistoryIndex={setHistoryIndex}
          inputRef={terminal.inputRef}
        />
      </div>
    </div>
  );
}
