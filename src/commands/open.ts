/**
 * Open command implementation - view project details.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';
import { projects } from '@/data/projects';

export const openCommand: CommandDefinition = {
  id: 'open',
  description: 'Open a project by name',
  usage: 'open <project-name>',
  handler: (args) => {
    if (args.length === 0) {
      return {
        type: 'text',
        text: 'Usage: open <project-name>\nPlease provide a project name.',
      };
    }

    const query = args[0].toLowerCase();
    const project = projects.find((p) => p.name.toLowerCase() === query);

    if (!project) {
      return { type: 'text', text: `Project not found: ${args[0]}` };
    }

    return { type: 'project-detail', project };
  },
};
