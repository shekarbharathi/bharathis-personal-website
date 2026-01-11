import React, { useState, useEffect, useRef } from 'react';
import { isUnixCommand, parseCommand } from '../commands';
import { executeUnixCommand } from '../commands/commandExecutor';

interface CommandLineProps {
  onRainCommand?: () => void;
  onSametymeNavigation?: () => void;
  onEasymilkNavigation?: () => void;
  onZukzukoneNavigation?: () => void;
}

const CommandLine: React.FC<CommandLineProps> = ({ onRainCommand, onSametymeNavigation, onEasymilkNavigation, onZukzukoneNavigation }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>([
    'MATRIX COMMAND INTERFACE v2.0',
    'Type "help" for available commands.',
    ''
  ]);
  const [showCursor, setShowCursor] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-scroll to bottom when output changes
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
    // Also scroll the window to bottom to ensure input is visible
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 50);
  }, [output]);

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Focus input on mount
  useEffect(() => {
    // Delay focus on mobile to prevent keyboard from opening immediately
    if (isMobile) {
      setTimeout(() => inputRef.current?.focus(), 1000);
    } else {
      inputRef.current?.focus();
    }
  }, []);

  const commands = {
    help: [
      'Available commands:',
      '  help - Show this help message',
      '  neo - About Bharathi Shekar',
      '  side-hustles - Side projects and ventures',
      '  patents - Patent portfolio',
      '  movies - Film and cinema interests',
      '  reboot - Reboot the matrix system',
      ''
    ],
    neo: [
      'Bharathi Shekar has',
      '',
      '  - held Product & Engineering roles at <a href="https://www.linkedin.com/in/bharathishekar/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">multiple companies</a> (Zeta, Ola, Yahoo, Sun Microsystems).',
      '  - moonlighted on a bunch of SaaS products & e-commerce services.',
      '  - many patents as an inventor.',
      '  - been a world cinema aficionado and an occasional in-house editor.',
      ''
    ],
    'side-hustles': [
      '- <a href="#" onclick="handleSametymeClick(event)" class="text-green-300 underline hover:text-green-200 transition-colors">SameTyme</a> was an appointment fulfilment (not booking) service in Bangalore. It scaled to 20K+ fulfilled appointments before shutting down.',
      '- <a href="#" onclick="handleEasymilkClick(event)" class="text-green-300 underline hover:text-green-200 transition-colors">EasyMilk</a> was a first of its kind e-commerce subscription service. It serviced 10K+ households at its peak in Hyderabad.',
      '- <a href="#" onclick="handleZukzukoneClick(event)" class="text-green-300 underline hover:text-green-200 transition-colors">ZukZukOne</a>: TV ScreenTime awareness app using computer vision on the edge.',
      '- Shulkam was a low cost money & material tracking system for SMBs.',
      '- Cognibloom was a micro-learning focused online evaluation tool.',
      ''
    ],
    patents: [
      '- <a href="https://patents.google.com/?inventor=Bharathi+Shekar" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">17 patents</a> granted (some expired!!) spanning computer vision, user location, data analytics, social and search.',
      '- 4 defensive publications spanning <a href="https://priorart.ip.com/IPCOM/000214927" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">search listings</a>, <a href="https://priorart.ip.com/IPCOM/000214394" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">advertisements</a>, <a href="https://priorart.ip.com/IPCOM/000216663" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">user location</a>, <a href="https://priorart.ip.com/IPCOM/000216324" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">social circle</a>.',
      ''
    ],
    movies: [
      '- <a href="https://cubicletalkies.wordpress.com/" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Cubicle Talkies</a> was a conversational style blog where <a href="https://www.imdb.com/name/nm7810077/" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Harish</a>, <a href="https://www.linkedin.com/in/karthickhariharan/" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Karthick</a> and Bharathi analysed movies from world cinema. See our <a href="https://cubicletalkies.wordpress.com/top-recommendations/" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">top recommended list</a>.',
      '- <a href="https://www.youtube.com/watch?v=esyuA1g8BqU" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Save Power to Empower</a>: A small video that Bharathi directed, wrote and edited.',
      '- <a href="https://www.youtube.com/watch?v=u3cdIyn0s5c" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Suraj & Samhita\'s bet</a>: An attempt at story telling using video clips from a real event.',
      '- <a href="https://www.youtube.com/watch?v=zTm8WB5-0sw" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Skopje, Tetovo, Ohrid</a>: An experiment in Montage style editing.',
      '- <a href="https://www.youtube.com/watch?v=DaPDuq8wUT8" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">Leonidas, The Spartan King</a>: An experiment in Parallel Editing.',
      ''
    ],
    reboot: []
  };

  // Add global function to handle SameTyme click
  useEffect(() => {
    (window as any).handleSametymeClick = (e: Event) => {
      e.preventDefault();
      // Trigger matrix rain animation
      onSametymeNavigation?.();
      // Navigate after animation completes
      setTimeout(() => {
        window.location.href = '/sametyme.html';
      }, 700);
    };

    (window as any).handleEasymilkClick = (e: Event) => {
      e.preventDefault();
      // Trigger matrix rain animation
      onEasymilkNavigation?.();
      // Navigate after animation completes
      setTimeout(() => {
        window.location.href = '/easymilk.html';
      }, 700);
    };

    (window as any).handleZukzukoneClick = (e: Event) => {
      e.preventDefault();
      // Trigger matrix rain animation
      onZukzukoneNavigation?.();
      // Navigate after animation completes
      setTimeout(() => {
        window.location.href = '/zukzukone.html';
      }, 700);
    };

    return () => {
      delete (window as any).handleSametymeClick;
      delete (window as any).handleEasymilkClick;
      delete (window as any).handleZukzukoneClick;
    };
  }, [onSametymeNavigation, onEasymilkNavigation, onZukzukoneNavigation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullInput = input.trim();
    const command = fullInput.toLowerCase().split(/\s+/)[0] || '';
    
    // Add command to history if it's not empty and not the same as the last command
    if (fullInput && (commandHistory.length === 0 || commandHistory[commandHistory.length - 1] !== fullInput)) {
      setCommandHistory(prev => [...prev, fullInput]);
    }
    
    // Reset history index
    setHistoryIndex(-1);
    
    // Add user input to output
    const newOutput = [...output, `> ${fullInput}`];
    
    if (command === 'reboot') {
      setOutput([...newOutput, 'Rebooting matrix system...', '']);
      // Trigger reboot animation after a short delay
      setTimeout(() => {
        onRainCommand?.();
      }, 500);
    } else if (commands[command as keyof typeof commands]) {
      setOutput([...newOutput, ...commands[command as keyof typeof commands]]);
    } else if (isUnixCommand(command)) {
      const result = executeUnixCommand(fullInput.toLowerCase());
      // Handle special clear command
      if (result.length === 1 && result[0] === '__CLEAR_SCREEN__') {
        setOutput(['MATRIX COMMAND INTERFACE v2.0', 'Type "help" for available commands.', '']);
        setInput('');
        return;
      }
      setOutput([...newOutput, ...result]);
    } else if (command === '') {
      setOutput([...newOutput, '']);
    } else {
      setOutput([...newOutput, `Command not found: ${command}`, 'Type "help" for available commands.', '']);
    }
    
    setInput('');
    
    // Scroll to bottom on mobile after command execution
    if (isMobile) {
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }, 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    // Prevent zoom on double tap for mobile
    e.preventDefault();
    handleFocus();
  };
  return (
    <div 
      className={`min-h-screen bg-black text-green-400 font-mono ${isMobile ? 'text-base p-3' : 'text-sm p-4'} overflow-auto cursor-text`}
      onClick={handleFocus}
      onTouchStart={handleTouchStart}
      style={{ 
        touchAction: 'manipulation',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <div className={`${isMobile ? 'max-w-full' : 'max-w-4xl'} mx-auto`}>
        {/* Matrix-style header */}
        <div className={`${isMobile ? 'mb-4' : 'mb-6'} text-center`}>
          <div className={`text-green-400 ${isMobile ? 'text-xs mb-1' : 'text-xs mb-2'}`}>
            {'█'.repeat(isMobile ? 30 : 50)}
          </div>
          <div className={`text-green-300 ${isMobile ? 'text-base' : 'text-lg'} font-bold tracking-wider`}>
            THE MATRIX
          </div>
          <div className={`text-green-400 ${isMobile ? 'text-xs mt-1' : 'text-xs mt-2'}`}>
            {'█'.repeat(isMobile ? 30 : 50)}
          </div>
        </div>

        {/* Terminal output */}
        <div ref={outputRef} className={`${isMobile ? 'mb-3' : 'mb-4'}`}>
          {output.map((line, index) => (
            <div key={index} className={`${isMobile ? 'leading-normal break-words' : 'leading-relaxed'}`} dangerouslySetInnerHTML={{ __html: line }}>
            </div>
          ))}
        </div>

        {/* Input line */}
        <form onSubmit={handleSubmit} className={`flex items-center ${isMobile ? 'sticky bottom-0 bg-black py-2' : ''}`}>
          <span className="text-green-400 mr-2">{'>'}</span>
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`bg-transparent text-green-400 outline-none w-full font-mono ${isMobile ? 'text-base' : ''}`}
              autoComplete="off"
              spellCheck="false"
              autoCapitalize="off"
              autoCorrect="off"
              inputMode="text"
              style={{ fontSize: isMobile ? '16px' : 'inherit' }}
            />
            <span 
              className={`absolute top-0 text-green-400 font-mono ${showCursor ? 'opacity-100' : 'opacity-0'} ${isMobile ? 'text-base' : ''}`}
              style={{ 
                left: `${input.length * (isMobile ? 9.6 : 8.4)}px`,
                fontSize: isMobile ? '16px' : 'inherit'
              }}
            >
              █
            </span>
          </div>
        </form>

        {/* Status line */}
        <div className={`${isMobile ? 'mt-4' : 'mt-8'} text-xs text-green-600 border-t border-green-800 pt-2`}>
          <div className={`${isMobile ? 'flex flex-col space-y-1' : 'flex justify-between'}`}>
            <span>STATUS: CONNECTED</span>
            <span>LOCATION: ZION MAINFRAME</span>
          </div>
        </div>
        
        {/* Mobile helper text */}
        {isMobile && (
          <div className="mt-4 text-xs text-green-600 text-center opacity-75">
            Tap anywhere to focus input • Try "help" command
          </div>
        )}
      </div>
    </div>
  );
};

export default CommandLine;