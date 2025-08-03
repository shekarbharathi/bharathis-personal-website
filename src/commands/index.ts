// List of supported Unix commands
export const unixCommands = [
  'ls',
  'pwd',
  'whoami'
] as const;

export type UnixCommand = typeof unixCommands[number];

// Check if a command is a supported Unix command
export const isUnixCommand = (command: string): command is UnixCommand => {
  return unixCommands.includes(command as UnixCommand);
};