/**
 * Command registry types for mapping commands to handlers.
 */

import type { CommandId } from './terminal';
import type { Project } from '@/types/project';

/** Command handler function signature */
export type CommandHandler = (
  args: string[],
  flags: Record<string, string | boolean>,
) => CommandResult;

/** Result of executing a command — discriminated union */
export type CommandResult =
  | { type: 'text'; text: string }
  | { type: 'project-list'; projects: Project[] }
  | { type: 'project-detail'; project: Project };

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
