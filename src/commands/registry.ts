/**
 * Command registry mapping command IDs to their definitions.
 */

import type { CommandRegistry } from '@/types/commands';
import { helpCommand } from './help';
import { aboutCommand } from './about';
import { projectsCommand } from './projects';
import { openCommand } from './open';
import { skillsCommand } from './skills';
import { clearCommand } from './clear';
import { contactCommand } from './contact';
import { lsCommand } from '../../lib/commands';

export const commandRegistry: CommandRegistry = {
  help: helpCommand,
  about: aboutCommand,
  projects: projectsCommand,
  open: openCommand,
  skills: skillsCommand,
  clear: clearCommand,
  contact: contactCommand,
  ls: lsCommand,
};

export function getCommand(id: string): ((typeof commandRegistry)[string] | undefined) {
  return commandRegistry[id];
}
