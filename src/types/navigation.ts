/**
 * Navigation and history types.
 */

import type { CommandResult } from '@/types/commands';

export interface HistoryEntry {
  command: string;
  timestamp: number;
  result: CommandResult;
}

export interface NavigationState {
  currentPath: string[];
  history: HistoryEntry[];
  historyIndex: number;
}

export interface RouteInfo {
  path: string;
  label: string;
  description: string;
}
