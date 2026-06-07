'use client';

import { useState } from 'react';

export default function Terminal() {
  const [outputLines, setOutputLines] = useState<React.ReactNode[]>([]);
  const [input, setInput] = useState('');

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      const trimmed = input.trim();
      if (trimmed) {
        setOutputLines((prev) => [...prev, `> ${trimmed}`]);
      }
      setInput('');
    }
  };

  return (
    <div className="terminal-window flex flex-col h-screen w-screen">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-[#333]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
      </div>

      {/* Output area */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-sm text-[#00ff00] bg-black">
        {outputLines.map((line, index) => (
          <div key={index} className="whitespace-pre-wrap break-words">
            {line}
          </div>
        ))}
      </div>

      {/* Input row */}
      <div className="flex items-center px-4 py-3 bg-black border-t border-[#333]">
        <span className="text-[#00ff00] font-mono mr-2">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none text-white font-mono text-sm outline-none caret-white"
          style={{
            caretColor: '#fff',
            animation: 'blink 1s step-start infinite',
          }}
          autoFocus
        />
      </div>
    </div>
  );
}
