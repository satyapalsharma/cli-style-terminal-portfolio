'use client';

import type { CommandResult } from '@/types/terminal';

interface OutputDisplayProps {
  output: CommandResult[];
}

export function OutputDisplay({ output }: OutputDisplayProps) {
  return (
    <div className="space-y-2">
      {output.map((result, index) => (
        <div key={index} className="whitespace-pre-wrap break-words">
          {result.output && <p>{result.output}</p>}
          {result.error && <p className="text-red-400">Error: {result.error}</p>}
        </div>
      ))}
    </div>
  );
}
