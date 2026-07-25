'use client';

import { TerminalShell } from './terminal/terminal-shell';

/**
 * Default export used by app/page.tsx.
 * Wraps the full terminal shell component.
 */
export default function Terminal() {
  return <TerminalShell />;
}
