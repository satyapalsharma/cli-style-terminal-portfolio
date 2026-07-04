'use client';

import { useState, useCallback, useEffect, type KeyboardEvent } from 'react';

interface CommandInputProps {
  prompt: string;
  value: string;
  history: string[];
  historyIndex: number;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  setHistoryIndex: (index: number) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function CommandInput({
  prompt,
  value,
  history,
  historyIndex,
  onChange,
  onSubmit,
  setHistoryIndex,
  inputRef,
}: CommandInputProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (localValue.trim()) {
          onSubmit(localValue);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (history.length === 0) return;
        let nextIndex: number;
        if (historyIndex === -1) {
          nextIndex = history.length - 1;
        } else if (historyIndex > 0) {
          nextIndex = historyIndex - 1;
        } else {
          nextIndex = historyIndex;
        }
        setHistoryIndex(nextIndex);
        onChange(history[nextIndex]);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex === -1) return;
        let nextIndex: number;
        if (historyIndex < history.length - 1) {
          nextIndex = historyIndex + 1;
          onChange(history[nextIndex]);
        } else {
          nextIndex = -1;
          onChange('');
        }
        setHistoryIndex(nextIndex);
      }
    },
    [localValue, onSubmit, history, historyIndex, onChange, setHistoryIndex],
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
