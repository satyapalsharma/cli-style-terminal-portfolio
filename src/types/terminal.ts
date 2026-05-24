/**
 * Terminal-specific types for the CLI-style portfolio.
 */

/** Supported command identifiers */
export type CommandId = 'help' | 'about' | 'projects' | 'skills' | 'clear' | 'history' | 'theme' | 'contact' | 'ls' | 'cd' | 'cat' | 'echo' | 'whoami' | 'date' | 'exit';

/** A parsed command with its arguments */
export interface ParsedCommand {
  id: CommandId;
  args: string[];
  raw: string;
  flags: Record<string, string | boolean>;
}

/** Result of executing a command */
export interface CommandResult {
  success: boolean;
  output: string;
  error?: string;
  clearScreen?: boolean;
}

/** Terminal theme options */
export type TerminalTheme = 'amber' | 'green' | 'blue' | 'white' | 'cyberpunk';

/** Terminal configuration */
export interface TerminalConfig {
  theme: TerminalTheme;
  prompt: string;
  cursorBlink: boolean;
  maxHistory: number;
  welcomeMessage: string;
  typingSpeed: number; // ms per character
}

/** Default terminal configuration */
export const DEFAULT_TERMINAL_CONFIG: TerminalConfig = {
  theme: 'green',
  prompt: 'visitor@portfolio:~$',
  cursorBlink: true,
  maxHistory: 100,
  welcomeMessage: `
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ██╗   ██╗██╗██████╗ ███████╗██████╗ ██╗   ██╗            ║
║   ██║   ██║██║██╔══██╗██╔════╝██╔══██╗╚██╗ ██╔╝            ║
║   ██║   ██║██║██████╔╝█████╗  ██████╔╝ ╚████╔╝             ║
║   �█║   ██║██║██╔══██╗██╔══╝  ██╔══██╗  ╚██╔╝              ║
║   �██████╔╝██║██║  ██║███████╗██║  ██║   ██║               ║
║   ⚙️   ╚═╝ ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝   ╚═╝               ║
║                                                              ║
║   Terminal Portfolio v1.0.0                                  ║
║   Type 'help' to see available commands.                      ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `,
  typingSpeed: 30,
};
