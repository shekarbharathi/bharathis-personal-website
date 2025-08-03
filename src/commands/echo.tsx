export const executeEcho = (subcommands: string[]): string[] => {
  // If no arguments, return empty line
  if (subcommands.length === 0) {
    return ['', ''];
  }
  
  // Check for -n flag (no trailing newline)
  const noNewline = subcommands.includes('-n') || subcommands.includes('n');
  
  // Filter out flags to get the actual text to echo
  const textArgs = subcommands.filter(arg => arg !== '-n' && arg !== 'n');
  
  // Join all arguments with spaces
  const text = textArgs.join(' ');
  
  // Return the text, with or without trailing newline based on -n flag
  if (noNewline) {
    return [text];
  } else {
    return [text, ''];
  }
};