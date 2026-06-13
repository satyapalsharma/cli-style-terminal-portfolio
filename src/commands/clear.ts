/**
 * Clear command implementation.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';

export const clearCommand: CommandDefinition = {
  id: 'clear',
  description: 'Clear the terminal screen',
  usage: 'clear',
  handler: () => {
    return { type: 'text', text: '' };
  },
};
