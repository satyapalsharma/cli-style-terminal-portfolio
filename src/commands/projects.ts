/**
 * Projects command implementation.
 */

import type { CommandDefinition } from '@/types/commands';
import { projects, getFeaturedProjects } from '@/data/projects';

function formatProject(p: (typeof projects)[0]): string {
  const featured = p.featured ? ' ★' : '';
  return `  ${p.name}${featured}\n    ${p.description}\n    Tech: ${p.techStack.join(', ')}\n`;
}

export const projectsCommand: CommandDefinition = {
  id: 'projects',
  description: 'List all projects',
  usage: 'projects [--featured]',
  handler: (_, flags) => {
    const list = flags.featured ? getFeaturedProjects() : projects;
    if (list.length === 0) {
      return 'No projects found.';
    }
    return `Projects (${list.length}):\n\n${list.map(formatProject).join('\n')}`;
  },
};
