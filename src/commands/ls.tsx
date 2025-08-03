export const executeLS = (subcommands: string[]): string[] => {
  // Check if -l flag is present (long format)
  const longFormat = subcommands.includes('-l') || subcommands.includes('l');
  
  if (longFormat) {
    return [
      'total 8',
      'drwxr-xr-x  2 neo  matrix  4096 Jan 15 12:00 documents',
      'drwxr-xr-x  2 neo  matrix  4096 Jan 15 12:00 projects',
      '-rw-r--r--  1 neo  matrix   256 Jan 15 12:00 readme.txt',
      '-rw-r--r--  1 neo  matrix   512 Jan 15 12:00 matrix.log',
      ''
    ];
  }
  
  // Default short format
  return [
    'documents',
    'projects',
    'readme.txt',
    'matrix.log',
    ''
  ];
};
    'total 8',
    'drwxr-xr-x  2 neo  matrix  4096 Jan 15 12:00 documents',
    'drwxr-xr-x  2 neo  matrix  4096 Jan 15 12:00 projects',
    '-rw-r--r--  1 neo  matrix   256 Jan 15 12:00 readme.txt',
    '-rw-r--r--  1 neo  matrix   512 Jan 15 12:00 matrix.log',
    ''
  ];
};