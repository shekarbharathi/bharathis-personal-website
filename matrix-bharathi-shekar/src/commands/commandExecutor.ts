import { UnixCommand, parseCommand } from './index';
import { executeLS } from './ls';
import { executePWD } from './pwd';
import { executeWhoami } from './whoami';
import { executeDate } from './date';
import { executeMail } from './mail';
import { executeClear } from './clear';
import { executeEcho } from './echo';

// Command executor mapping with subcommand support
const commandExecutors: Record<UnixCommand, (subcommands: string[]) => string[]> = {
  'ls': executeLS,
  'pwd': executePWD,
  'whoami': executeWhoami,
  'date': executeDate,
  'mail': executeMail,
  'clear': executeClear,
  'echo': executeEcho
};

// Execute a Unix command with subcommands
export const executeUnixCommand = (input: string): string[] => {
  const { command, subcommands } = parseCommand(input);
  
  if (!command) {
    return ['', ''];
  }
  
  const executor = commandExecutors[command as UnixCommand];
  if (executor) {
    return executor(subcommands);
  }
  return [`Command execution failed: ${command}`, ''];
};