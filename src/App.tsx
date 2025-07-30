import React, { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import CommandLine from './components/CommandLine';

function App() {
  const [showCommandLine, setShowCommandLine] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [showRainAnimation, setShowRainAnimation] = useState(false);
  const [showSametymeRain, setShowSametymeRain] = useState(false);

  const handleAnimationComplete = () => {
    setFadeOut(true);
    // Wait for fade out to complete before showing command line
    setTimeout(() => {
      setShowCommandLine(true);
    }, 700);
  };

  const handleRainCommand = () => {
    setShowRainAnimation(true);
    setShowCommandLine(false);
  };

  const handleRainComplete = () => {
    setShowRainAnimation(false);
    setShowCommandLine(true);
  };

  const handleSametymeNavigation = () => {
    setShowSametymeRain(true);
    setShowCommandLine(false);
  };

  const handleSametymeRainComplete = () => {
    setShowSametymeRain(false);
    // Navigation will be handled by the CommandLine component
  };

  return (
    <div className="relative">
      {!showCommandLine && (
        <div className={`transition-opacity duration-1000 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
          <MatrixRain onAnimationComplete={handleAnimationComplete} />
        </div>
      )}
      {showRainAnimation && (
        <div className="animate-fade-in">
          <MatrixRain onAnimationComplete={handleRainComplete} duration={3000} />
        </div>
      )}
      {showSametymeRain && (
        <div className="animate-fade-in">
          <MatrixRain onAnimationComplete={handleSametymeRainComplete} duration={700} />
        </div>
      )}
      {showCommandLine && (
        <div className="animate-fade-in">
          <CommandLine onRainCommand={handleRainCommand} onSametymeNavigation={handleSametymeNavigation} />
        </div>
      )}
    </div>
  );
}

export default App;