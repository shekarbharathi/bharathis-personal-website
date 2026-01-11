import React from 'react';

interface CommandHandlers {
  onRainCommand?: () => void;
  onSametymeNavigation?: () => void;
  onEasymilkNavigation?: () => void;
  onZukzukoneNavigation?: () => void;
}

export function executeCommand(command: string, handlers: CommandHandlers): React.ReactNode {
  const cmd = command.toLowerCase().trim();
  
  switch (cmd) {
    case 'help':
      return (
        <div className="space-y-1">
          <div className="text-green-300">Available commands:</div>
          <div className="ml-4 space-y-1 text-green-400/80">
            <div>help - Show this help message</div>
            <div>clear - Clear the terminal</div>
            <div>sametyme - Access SameTyme project archive</div>
            <div>easymilk - Access EasyMilk project archive</div>
            <div>zukzukone - Access ZukZukOne project archive</div>
            <div>whoami - Display current user</div>
            <div>date - Show current date and time</div>
          </div>
        </div>
      );
    
    case 'clear':
      // This will be handled by the CommandLine component
      return null;
    
    case 'sametyme':
      handlers.onSametymeNavigation?.();
      return <div className="text-green-300">Accessing SameTyme archive...</div>;
    
    case 'easymilk':
      handlers.onEasymilkNavigation?.();
      return <div className="text-green-300">Accessing EasyMilk archive...</div>;
    
    case 'zukzukone':
      handlers.onZukzukoneNavigation?.();
      return <div className="text-green-300">Accessing ZukZukOne archive...</div>;
    
    case 'whoami':
      return <div>neo</div>;
    
    case 'date':
      return <div>{new Date().toString()}</div>;
    
    default:
      return (
        <div className="text-red-400">
          Command not found: {command}. Type 'help' for available commands.
        </div>
      );
  }
}