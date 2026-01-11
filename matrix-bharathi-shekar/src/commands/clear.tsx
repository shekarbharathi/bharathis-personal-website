export const executeClear = (subcommands: string[]): string[] => {
  // Clear command returns empty array to indicate screen should be cleared
  // This will be handled specially in the CommandLine component
  return ['__CLEAR_SCREEN__'];
};