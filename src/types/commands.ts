/**
 * Command registry types for mapping commands to handlers.
 */

import type { CommandId } from './terminal';

/** Command handler function signature */
export type CommandHandler = (
  args: string[],
  flags: Record<string, string | boolean>,
) => string | { output: string; error?: string; clearScreen?: boolean };

/** Command metadata */
export interface CommandDefinition {
  id: CommandId;
  description: string;
  usage: string;
  handler: CommandHandler;
}

/** Command registry */
export interface CommandRegistry {
  [key: string]: CommandDefinition;
}
