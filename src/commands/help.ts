/**
 * Help command implementation.
 */

import type { CommandDefinition, CommandResult } from '@/types/commands';

export const helpCommand: CommandDefinition = {
  id: 'help',
  description: 'Show available commands',
  usage: 'help [command]',
  handler: (args) => {
    if (args.length > 0) {
      return { type: 'text', text: `Help for '${args[0]}': (detailed help coming soon)` };
    }
    return {
      type: 'text',
      text: `Available commands:
  help        Show this help message
  about       Learn more about me
  projects    List all projects
  open <name> Open a project by name
  skills      View skills and expertise
  clear       Clear the terminal screen
  history     Show command history
  theme       Change terminal theme (amber, green, blue, white, cyberpunk)
  contact     Get contact information
  whoami      Display current user
  date        Show current date and time
  echo        Echo arguments back
  ls          List directory contents (simulated)
  cat         Display file contents (simulated)`,
    };
  },
};
