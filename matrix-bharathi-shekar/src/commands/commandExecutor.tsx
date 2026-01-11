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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ color: '#00ff00', fontSize: '16px' }}>Available commands:</div>
          <div style={{ marginLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', color: '#00ff00' }}>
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
      return <div style={{ color: '#00ff00' }}>Accessing SameTyme archive...</div>;

    case 'easymilk':
      handlers.onEasymilkNavigation?.();
      return <div style={{ color: '#00ff00' }}>Accessing EasyMilk archive...</div>;

    case 'zukzukone':
      handlers.onZukzukoneNavigation?.();
      return <div style={{ color: '#00ff00' }}>Accessing ZukZukOne archive...</div>;

    case 'whoami':
      return <div style={{ color: '#00ff00' }}>neo</div>;

    case 'date':
      return <div style={{ color: '#00ff00' }}>{new Date().toString()}</div>;

    default:
      return (
        <div style={{ color: '#ff0000' }}>
          Command not found: {command}. Type 'help' for available commands.
        </div>
      );
  }
}