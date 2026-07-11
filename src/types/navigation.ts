/**
 * Navigation and history types.
 */

import type { CommandResult } from '@/types/commands';

/** A single entry in the command history. */
export interface HistoryEntry {
  command: string;
  timestamp: number;
  result: CommandResult;
}

/** Current state of the terminal navigation. */
export interface NavigationState {
  currentPath: string[];
  history: HistoryEntry[];
  historyIndex: number;
}

/** Information about a navigable route. */
export interface RouteInfo {
  path: string;
  label: string;
  description: string;
}
