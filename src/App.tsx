import React, { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import CommandLine from './components/CommandLine';

function App() {
  const [showCommandLine, setShowCommandLine] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleAnimationComplete = () => {
    setFadeOut(true);
    // Wait for fade out to complete before showing command line
    setTimeout(() => {
      setShowCommandLine(true);
    }, 1000);
  };

  return (
    <div className="relative">
      {!showCommandLine && (
        <div className={`transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
          <MatrixRain onAnimationComplete={handleAnimationComplete} />
        </div>
      )}
      {showCommandLine && (
        <div className="animate-fade-in">
          <CommandLine />
        </div>
      )}
    </div>
  );
}

export default App;