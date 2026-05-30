/**
 * Tests for the command parser.
 */

import { parseCommand } from '@/lib/parser';

describe('parseCommand', () => {
  it('parses a simple command', () => {
    const result = parseCommand('help');
    expect(result).not.toBeNull();
    expect(result?.id).toBe('help');
    expect(result?.args).toEqual([]);
  });

  it('parses a command with arguments', () => {
    const result = parseCommand('projects --featured true');
    expect(result?.id).toBe('projects');
    expect(result?.args).toEqual(['--featured', 'true']);
    expect(result?.flags).toEqual({ featured: 'true' });
  });

  it('parses a command with quoted arguments', () => {
    const result = parseCommand('echo "hello world"');
    expect(result?.id).toBe('echo');
    expect(result?.args).toEqual(['hello world']);
  });

  it('returns null for empty input', () => {
    expect(parseCommand('')).toBeNull();
    expect(parseCommand('   ')).toBeNull();
  });

  it('parses boolean flags', () => {
    const result = parseCommand('skills --verbose');
    expect(result?.flags).toEqual({ verbose: true });
  });
});
