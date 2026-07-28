/**
 * Additional command implementations.
 */

import type { CommandDefinition } from '@/types/commands';
import { projects } from '../data/projects';

function formatProject(p: (typeof projects)[0]): string {
  const name = p.name.padEnd(20);
  const description = p.description.padEnd(55);
  const tech = p.tech.join(', ');
  return `${name}  ${description}  ${tech}`;
}

export const lsCommand: CommandDefinition = {
  id: 'ls',
  description: 'List projects',
  usage: 'ls',
  handler: () => {
    return {
      type: 'text',
      text: projects.map(formatProject).join('\n'),
    };
  },
};
