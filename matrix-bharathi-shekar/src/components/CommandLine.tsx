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
    <div className="w-full h-full bg-black text-green-400 font-mono text-sm flex flex-col">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b-2 border-green-400">
        <Terminal size={16} className="text-green-400" />
        <span className="text-green-400 font-bold text-lg">The Matrix</span>
        <div className="ml-auto flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>

      {/* Terminal Content */}
      <div
        ref={terminalRef}
        className="flex-1 p-4 overflow-y-auto cursor-text bg-black"
        onClick={handleTerminalClick}
      >
        {/* Welcome Message */}
        <div className="mb-6 text-green-400">
          <div className="text-green-400 mb-3 font-bold text-lg">Matrix Command Line Interface v2.0</div>
          <div className="text-green-400 text-base">
            Type 'help' for available commands.
          </div>
        </div>

        {/* Command History */}
        {history.map((entry, index) => (
          <div key={index} className="mb-2">
            {/* Command Input */}
            <div className="flex items-center gap-2 mb-1">
              <User size={12} className="text-green-300" />
              <span className="text-green-300">neo@matrix</span>
              <span className="text-green-500">:</span>
              <Folder size={12} className="text-blue-400" />
              <span className="text-blue-400">~</span>
              <ChevronRight size={12} className="text-green-400" />
              <span className="text-green-400">{entry.command}</span>
            </div>
            {/* Command Output */}
            <div className="ml-4 text-green-400/90">
              {entry.output}
            </div>
          </div>
        ))}

        {/* Current Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <User size={12} className="text-green-300" />
          <span className="text-green-300">neo@matrix</span>
          <span className="text-green-500">:</span>
          <Folder size={12} className="text-blue-400" />
          <span className="text-blue-400">~</span>
          <ChevronRight size={12} className="text-green-400" />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-green-400"
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
};