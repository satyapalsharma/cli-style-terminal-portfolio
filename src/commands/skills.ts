/**
 * Skills command implementation.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';
import { skills } from '@/data/skills';

function formatSkill(s: (typeof skills)[0]): string {
  return `  ${s.name} (${s.level}) - ${s.yearsOfExperience}y\n    ${s.description}`;
}

export const skillsCommand: CommandDefinition = {
  id: 'skills',
  description: 'View skills and expertise',
  usage: 'skills [category]',
  handler: (args) => {
    if (args.length > 0) {
      const category = args[0];
      const filtered = skills.filter((s) => s.category === category);
      if (filtered.length === 0) {
        return { type: 'text', text: `No skills found in category: ${category}` };
      }
      return { type: 'text', text: `Skills in ${category}:\n\n${filtered.map(formatSkill).join('\n\n')}` };
    }
    return { type: 'text', text: `Skills Overview:\n\n${skills.map(formatSkill).join('\n\n')}` };
  },
};
