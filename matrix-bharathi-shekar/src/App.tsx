import React, { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import { CommandLine } from './components/CommandLine';

function App() {
  const [showCommandLine, setShowCommandLine] = useState(() => {
    // Check if we're returning from sametyme.html
    return window.location.hash === '#return';
  });
  const [fadeOut, setFadeOut] = useState(false);
  const [showRainAnimation, setShowRainAnimation] = useState(false);
  const [showSametymeRain, setShowSametymeRain] = useState(false);
  const [showEasymilkRain, setShowEasymilkRain] = useState(false);
  const [showZukzukoneRain, setShowZukzukoneRain] = useState(false);

  // Clear the hash after checking it
  React.useEffect(() => {
    if (window.location.hash === '#return') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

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

  const handleEasymilkNavigation = () => {
    setShowEasymilkRain(true);
    setShowCommandLine(false);
  };

  const handleEasymilkRainComplete = () => {
    setShowEasymilkRain(false);
    // Navigation will be handled by the CommandLine component
  };

  const handleZukzukoneNavigation = () => {
    setShowZukzukoneRain(true);
    setShowCommandLine(false);
  };

  const handleZukzukoneRainComplete = () => {
    setShowZukzukoneRain(false);
    // Navigation will be handled by the CommandLine component
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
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
      {showEasymilkRain && (
        <div className="animate-fade-in">
          <MatrixRain onAnimationComplete={handleEasymilkRainComplete} duration={700} />
        </div>
      )}
      {showZukzukoneRain && (
        <div className="animate-fade-in">
          <MatrixRain onAnimationComplete={handleZukzukoneRainComplete} duration={700} />
        </div>
      )}
      {showCommandLine && (
        <div className="animate-fade-in absolute inset-0 w-full h-full">
          <CommandLine onRainCommand={handleRainCommand} onSametymeNavigation={handleSametymeNavigation} onEasymilkNavigation={handleEasymilkNavigation} onZukzukoneNavigation={handleZukzukoneNavigation} />
        </div>
      )}
    </div>
  );
}

export default App;