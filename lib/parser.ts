import type { ParsedCommand } from '../src/types/terminal';

export { parseCommand } from '../src/lib/parser';
export type { ParsedCommand } from '../src/types/terminal';
export type Command = ParsedCommand;
