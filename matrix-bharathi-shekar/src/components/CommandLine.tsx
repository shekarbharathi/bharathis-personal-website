import React, { useState, useEffect, useRef } from 'react';
import { Terminal, User, Folder, ChevronRight } from 'lucide-react';
import { executeCommand } from '../commands/commandExecutor.tsx';

interface CommandLineProps {
  onRainCommand?: () => void;
  onSametymeNavigation?: () => void;
  onEasymilkNavigation?: () => void;
  onZukzukoneNavigation?: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
  timestamp: Date;
}

export const CommandLine: React.FC<CommandLineProps> = ({
  onRainCommand,
  onSametymeNavigation,
  onEasymilkNavigation,
  onZukzukoneNavigation
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleSametymeNavigation = () => {
    // Trigger matrix rain animation
    onSametymeNavigation?.();
    // Navigate after animation completes
    setTimeout(() => {
      window.location.href = '/matrix-bharathi-shekar/sametyme.html';
    }, 700);
  };

  const handleEasymilkNavigation = () => {
    // Trigger matrix rain animation
    onEasymilkNavigation?.();
    // Navigate after animation completes
    setTimeout(() => {
      window.location.href = '/matrix-bharathi-shekar/easymilk.html';
    }, 700);
  };

  const handleZukzukoneNavigation = () => {
    // Trigger matrix rain animation
    onZukzukoneNavigation?.();
    // Navigate after animation completes
    setTimeout(() => {
      window.location.href = '/matrix-bharathi-shekar/zukzukone.html';
    }, 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    const command = input.trim();
    setCommandHistory(prev => [...prev, command]);
    setHistoryIndex(-1);

    // Execute command and get output
    const output = executeCommand(command, {
      onRainCommand,
      onSametymeNavigation: handleSametymeNavigation,
      onEasymilkNavigation: handleEasymilkNavigation,
      onZukzukoneNavigation: handleZukzukoneNavigation
    });

    setHistory(prev => [...prev, {
      command,
      output,
      timestamp: new Date()
    }]);

    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const handleTerminalClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="w-full h-full font-mono flex flex-col" style={{ backgroundColor: '#000000' }}>
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b-2" style={{ backgroundColor: '#1a1a1a', borderColor: '#00ff00' }}>
        <Terminal size={20} style={{ color: '#00ff00' }} />
        <span className="font-bold text-xl" style={{ color: '#00ff00' }}>The Matrix</span>
        <div className="ml-auto flex gap-1">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ff0000' }}></div>
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ffff00' }}></div>
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#00ff00' }}></div>
        </div>
      </div>

      {/* Terminal Content */}
      <div
        ref={terminalRef}
        className="flex-1 p-6 overflow-y-auto cursor-text"
        style={{ backgroundColor: '#000000' }}
        onClick={handleTerminalClick}
      >
        {/* Welcome Message */}
        <div className="mb-8">
          <div className="mb-4 font-bold text-2xl" style={{ color: '#00ff00' }}>Matrix Command Line Interface v2.0</div>
          <div className="text-lg" style={{ color: '#00ff00' }}>
            Type 'help' for available commands.
          </div>
        </div>

        {/* Command History */}
        {history.map((entry, index) => (
          <div key={index} className="mb-3">
            {/* Command Input */}
            <div className="flex items-center gap-2 mb-1">
              <User size={14} style={{ color: '#00ff00' }} />
              <span style={{ color: '#00ff00' }}>neo@matrix</span>
              <span style={{ color: '#00ff00' }}>:</span>
              <Folder size={14} style={{ color: '#00aaff' }} />
              <span style={{ color: '#00aaff' }}>~</span>
              <ChevronRight size={14} style={{ color: '#00ff00' }} />
              <span style={{ color: '#00ff00' }}>{entry.command}</span>
            </div>
            {/* Command Output */}
            <div className="ml-4" style={{ color: '#00ff00' }}>
              {entry.output}
            </div>
          </div>
        ))}

        {/* Current Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 text-base">
          <User size={14} style={{ color: '#00ff00' }} />
          <span style={{ color: '#00ff00' }}>neo@matrix</span>
          <span style={{ color: '#00ff00' }}>:</span>
          <Folder size={14} style={{ color: '#00aaff' }} />
          <span style={{ color: '#00aaff' }}>~</span>
          <ChevronRight size={14} style={{ color: '#00ff00' }} />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none"
            style={{ backgroundColor: 'transparent', color: '#00ff00', fontSize: '16px' }}
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
};