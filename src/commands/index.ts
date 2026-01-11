// List of supported Unix commands
export const unixCommands = [
  'ls',
  'pwd',
  'whoami',
  'date',
  'mail',
  'clear',
  'echo'
] as const;

export type UnixCommand = typeof unixCommands[number];

// Parse command input to extract base command and subcommands
export const parseCommand = (input: string): { command: string; subcommands: string[] } => {
  const parts = input.trim().split(/\s+/);
  const command = parts[0] || '';
  const subcommands = parts.slice(1);
  return { command, subcommands };
};

// Check if a base command is a supported Unix command
export const isUnixCommand = (command: string): command is UnixCommand => {
  return unixCommands.includes(command as UnixCommand);
};