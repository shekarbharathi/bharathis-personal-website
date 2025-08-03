import { UnixCommand } from './index';
import { executeLS } from './ls';
import { executePWD } from './pwd';
import { executeWhoami } from './whoami';

// Command executor mapping
const commandExecutors: Record<UnixCommand, () => string[]> = {
  'ls': executeLS,
  'pwd': executePWD,
  'whoami': executeWhoami
};

// Execute a Unix command
export const executeUnixCommand = (command: UnixCommand): string[] => {
  const executor = commandExecutors[command];
  if (executor) {
    return executor();
  }
  return [`Command execution failed: ${command}`, ''];
};