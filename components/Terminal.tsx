'use client';

import { useState, useCallback } from 'react';
import { parseCommand } from '../lib/parser';
import { commandHandlers } from '../lib/commands';

export default function Terminal() {
  const [input, setInput] = useState('');
  const [outputLines, setOutputLines] = useState<React.ReactNode[]>([]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        const trimmed = input.trim();
        if (!trimmed) return;

        const parsed = parseCommand(trimmed);
        const newLines: React.ReactNode[] = [...outputLines, `> ${input}`];

        if (parsed && commandHandlers[parsed.id]) {
          newLines.push(commandHandlers[parsed.id](parsed));
        } else {
          newLines.push(`command not found: ${parsed ? parsed.id : trimmed}`);
        }

        setOutputLines(newLines);
        setInput('');
      }
    },
    [input, outputLines]
  );

  return (
    <div>
      {outputLines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
