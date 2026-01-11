export const executeDate = (subcommands: string[]): string[] => {
  const now = new Date();
  
  // Check for specific format flags
  if (subcommands.includes('-u') || subcommands.includes('u')) {
    // UTC format
    return [
      now.toUTCString(),
      ''
    ];
  }
  
  if (subcommands.includes('-I') || subcommands.includes('I')) {
    // ISO format
    return [
      now.toISOString(),
      ''
    ];
  }
  
  if (subcommands.includes('-R') || subcommands.includes('R')) {
    // RFC format
    return [
      now.toString(),
      ''
    ];
  }
  
  // Default Unix date format
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const day = now.getDate().toString().padStart(2, ' ');
  const time = now.toTimeString().split(' ')[0];
  const timezone = now.toTimeString().split(' ')[1];
  const year = now.getFullYear();
  
  const dateString = `${dayName} ${monthName} ${day} ${time} ${timezone} ${year}`;
  
  return [
    dateString,
    ''
  ];
};