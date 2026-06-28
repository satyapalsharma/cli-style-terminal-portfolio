/**
 * About command implementation.
 */

import type { CommandDefinition } from '@/types/commands';
import { profile } from '@/data/profile';

export const aboutCommand: CommandDefinition = {
  id: 'about',
  description: 'Show bio',
  usage: 'about',
  handler: () => {
    const lines: string[] = [profile.name, profile.bio];

    if (profile.technicalSummary.length > 0) {
      lines.push('Technical summary:');
      for (const item of profile.technicalSummary) {
        lines.push(`- ${item}`);
      }
    }

    return lines.join('\n');
  },\};
