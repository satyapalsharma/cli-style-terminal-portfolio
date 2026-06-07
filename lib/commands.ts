import type { Command } from './parser';
import type { ReactNode } from 'react';

export type CommandHandler = (command: Command) => ReactNode;

export const commandHandlers: Record<string, CommandHandler> = {
  help: () =>
    'help - Show available commands\nabout - Show bio\nls - List projects\nskills - Show skill tree\nopen <project> - Open project details',
};
