import React, { useState, useEffect, useRef } from 'react';

const CommandLine: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>([
    'MATRIX COMMAND INTERFACE v2.0',
    'Type "help" for available commands.',
    ''
  ]);
  const [showCursor, setShowCursor] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const commands = {
    help: [
      'Available commands:',
      '  help - Show this help message',
      '  neo - About Bharathi Shekar',
      '  patents - Patent portfolio',
      '  clear - Clear the screen',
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
    patents: [
      '- <a href="https://patents.google.com/?inventor=Bharathi+Shekar" target="_blank" rel="noopener noreferrer" class="text-green-300 underline hover:text-green-200 transition-colors">17 patents</a> granted (some expired!!) spanning computer vision, user location, data analytics, social and search.',
      '- 4 defensive publications spanning search listings, advertisements, user location, social circle.',
      ''
    ],
    clear: []
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = input.toLowerCase().trim();
    
    // Add user input to output
    const newOutput = [...output, `> ${input}`];
    
    if (command === 'clear') {
      setOutput(['MATRIX COMMAND INTERFACE v2.0', 'Type "help" for available commands.', '']);
    } else if (commands[command as keyof typeof commands]) {
      setOutput([...newOutput, ...commands[command as keyof typeof commands]]);
    } else if (command === '') {
      setOutput([...newOutput, '']);
    } else {
      setOutput([...newOutput, `Command not found: ${command}`, 'Type "help" for available commands.', '']);
    }
    
    setInput('');
  };

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div 
      className="min-h-screen bg-black text-green-400 font-mono text-sm p-4 overflow-auto cursor-text"
      onClick={handleFocus}
    >
      <div className="max-w-4xl mx-auto">
        {/* Matrix-style header */}
        <div className="mb-6 text-center">
          <div className="text-green-400 text-xs mb-2">
            {'█'.repeat(50)}
          </div>
          <div className="text-green-300 text-lg font-bold tracking-wider">
            THE MATRIX
          </div>
          <div className="text-green-400 text-xs mt-2">
            {'█'.repeat(50)}
          </div>
        </div>

        {/* Terminal output */}
        <div className="mb-4">
          {output.map((line, index) => (
            <div key={index} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: line }}>
            </div>
          ))}
        </div>

        {/* Input line */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-green-400 mr-2">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent text-green-400 outline-none flex-1 font-mono"
            autoComplete="off"
            spellCheck="false"
          />
          <span className={`text-green-400 ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}>
            █
          </span>
        </form>

        {/* Status line */}
        <div className="mt-8 text-xs text-green-600 border-t border-green-800 pt-2">
          <div className="flex justify-between">
            <span>STATUS: CONNECTED</span>
            <span>USER: NEO</span>
            <span>LOCATION: ZION MAINFRAME</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandLine;