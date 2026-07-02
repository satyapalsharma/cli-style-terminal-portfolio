/**
 * About command implementation.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';

export const aboutCommand: CommandDefinition = {
  id: 'about',
  description: 'Learn more about me',
  usage: 'about',
  handler: () => {
    return {
      type: 'text',
      text: `Hi, I'm a Full-Stack Engineer passionate about building elegant,
performant web applications.

I specialize in TypeScript, React, and Node.js, with a keen eye for
user experience and clean architecture.

When I'm not coding, you'll find me exploring new technologies,
contributing to open source, or optimizing terminal workflows.`,
    };
  },
};
