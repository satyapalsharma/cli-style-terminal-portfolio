/**
 * Contact command implementation.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';

export const contactCommand: CommandDefinition = {
  id: 'contact',
  description: 'Get contact information',
  usage: 'contact',
  handler: () => {
    return {
      type: 'text',
      text: `Contact Information:\n  Email:    hello@example.com\n  GitHub:   github.com/example\n  LinkedIn: linkedin.com/in/example\n  Twitter:  @example`,
    };
  },
};
