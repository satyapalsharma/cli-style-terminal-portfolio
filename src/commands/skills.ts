/**
 * Skills command implementation.
 */

import type { CommandDefinition } from '@/types/commands';
import { skills } from '@/data/skills';
import { skillTree } from '@/data/skills';

function formatSkill(s: (typeof skills)[0]): string {
  return `  ${s.name} (${s.level}) - ${s.yearsOfExperience}y\n    ${s.description}`;
}

function formatSkillTree(tree: typeof skillTree): string {
  const lines: string[] = [];

  for (const category of Object.keys(tree)) {
    lines.push(category);
    const subcategories = tree[category];
    for (const subcategory of Object.keys(subcategories)) {
      lines.push(`  ${subcategory}`);
      const skillList = subcategories[subcategory];
      for (const skill of skillList) {
        lines.push(`    - ${skill}`);
      }
    }
  }

  return lines.join('\n');
}

export const skillsCommand: CommandDefinition = {
  id: 'skills',
  description: 'Show skill tree',
  usage: 'skills',
  handler: (args) => {
    if (args.length > 0) {
      const category = args[0];
      const filtered = skills.filter((s) => s.category === category);
      if (filtered.length === 0) {
        return {
          type: 'text',
          text: `No skills found in category: ${category}`,
        };
      }
      return {
        type: 'text',
        text: `Skills in ${category}:\n\n${filtered.map(formatSkill).join('\n\n')}`,
      };
    }
    return {
      type: 'text',
      text: `Skill Tree:\n\n${formatSkillTree(skillTree)}`,
    };
  },
};
