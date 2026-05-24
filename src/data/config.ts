/**
 * Application configuration loader.
 */

import type { TerminalConfig } from '@/types/terminal';
import { DEFAULT_TERMINAL_CONFIG } from '@/types/terminal';

/**
 * Load terminal configuration from environment variables or defaults.
 */
export function loadTerminalConfig(): TerminalConfig {
  const theme = (process.env.NEXT_PUBLIC_TERMINAL_THEME as TerminalConfig['theme']) || DEFAULT_TERMINAL_CONFIG.theme;
  const prompt = process.env.NEXT_PUBLIC_TERMINAL_PROMPT || DEFAULT_TERMINAL_CONFIG.prompt;
  const cursorBlink = process.env.NEXT_PUBLIC_TERMINAL_CURSOR_BLINK !== 'false';
  const maxHistory = parseInt(process.env.NEXT_PUBLIC_TERMINAL_MAX_HISTORY || String(DEFAULT_TERMINAL_CONFIG.maxHistory), 10);
  const typingSpeed = parseInt(process.env.NEXT_PUBLIC_TERMINAL_TYPING_SPEED || String(DEFAULT_TERMINAL_CONFIG.typingSpeed), 10);

  return {
    theme,
    prompt,
    cursorBlink,
    maxHistory: Number.isNaN(maxHistory) ? DEFAULT_TERMINAL_CONFIG.maxHistory : maxHistory,
    welcomeMessage: DEFAULT_TERMINAL_CONFIG.welcomeMessage,
    typingSpeed: Number.isNaN(typingSpeed) ? DEFAULT_TERMINAL_CONFIG.typingSpeed : typingSpeed,
  };
}
