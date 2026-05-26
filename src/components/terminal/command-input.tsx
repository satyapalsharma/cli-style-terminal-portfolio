'use client';

import { useState, useCallback, useEffect, type KeyboardEvent } from 'react';

interface CommandInputProps {
  prompt: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function CommandInput({\ prompt, value, onChange, onSubmit, onHistoryUp, onHistoryDown, inputRef }: CommandInputProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onSubmit(localValue);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        onHistoryUp();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        onHistoryDown();
      }
    },
    [localValue, onSubmit, onHistoryUp, onHistoryDown],
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChange(newValue);
  }, [onChange]);

  return (
    <div className="flex items-center gap-2">
      <span className="text-green-400 whitespace-nowrap">{prompt}</span>
      <input
        ref={inputRef}
        type="text"
        value={localValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="flex-1 bg-transparent outline-none caret-green-400"
        autoFocus
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
