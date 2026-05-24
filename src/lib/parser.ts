/**
 * Command parser utilities for the terminal interface.
 */

import type { ParsedCommand, CommandId } from '@/types/terminal';

/**
 * Parse a raw command string into a structured ParsedCommand.
 */
export function parseCommand(raw: string): ParsedCommand | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const parts = splitCommand(trimmed);
  const commandId = parts[0] as CommandId;
  const args = parts.slice(1);
  const flags = parseFlags(args);

  return {
    id: commandId,
    args,
    raw: trimmed,
    flags,
  };
}

/**
 * Split a command string respecting quoted strings.
 */
function splitCommand(input: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if ((char === '"' || char === "'") && !inQuotes) {
      inQuotes = true;
      quoteChar = char;
      continue;
    }

    if (char === quoteChar && inQuotes) {
      inQuotes = false;
      quoteChar = '';
      continue;
    }

    if (char === ' ' && !inQuotes) {
      if (current) {
        result.push(current);
        current = '';
      }
      continue;
    }

    current += char;
  }

  if (current) {
    result.push(current);
  }

  return result;
}

/**
 * Parse flags from arguments (e.g., --flag value or --flag).
 */
function parseFlags(args: string[]): Record<string, string | boolean> {
  const flags: Record<string, string | boolean> = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const flagName = arg.slice(2);
      const nextArg = args[i + 1];
      if (nextArg && !nextArg.startsWith('--')) {
        flags[flagName] = nextArg;
        i++;
      } else {
        flags[flagName] = true;
      }
    } else if (arg.startsWith('-')) {
      const flagName = arg.slice(1);
      flags[flagName] = true;
    }
  }

  return flags;
}
