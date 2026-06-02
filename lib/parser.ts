/**
 * Command parser logic for the terminal interface.
 */

/**
 * Represents a parsed command with its name, arguments, and validity status.
 */
export type Command = {
  name: string;
  args: string[];
  isValid: boolean;
};

/**
 * List of known commands recognized by the parser.
 */
export const KNOWN_COMMANDS = ['help', 'about', 'ls', 'skills', 'open'] as const;

/**
 * Parse a raw command string into a structured Command object.
 *
 * - Trims leading/trailing whitespace.
 * - Splits the trimmed string on whitespace (handles multiple spaces, tabs).
 * - Lowercases only the first token (command name).
 * - Preserves the case of all arguments.
 * - Validates the command name against KNOWN_COMMANDS.
 *
 * @param input - The raw command string from user input.
 * @returns A Command object with name, args, and isValid fields.
 */
export function parseCommand(input: string): Command {
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      name: '',
      args: [],
      isValid: false,
    };
  }

  const tokens = trimmed.split(/\s+/);
  const name = tokens[0].toLowerCase();
  const args = tokens.slice(1);

  if ((KNOWN_COMMANDS as readonly string[]).includes(name)) {
    return {
      name,
      args,
      isValid: true,
    };
  }

  return {
    name,
    args,
    isValid: false,
  };
}
