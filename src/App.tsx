import React, { useState } from 'react';
import MatrixRain from './components/MatrixRain';
import CommandLine from './components/CommandLine';

function App() {
  const [showCommandLine, setShowCommandLine] = useState(false);

  const handleAnimationComplete = () => {
    setShowCommandLine(true);
  };

  return (
    <div className="relative">
      {!showCommandLine && (
        <MatrixRain onAnimationComplete={handleAnimationComplete} />
      )}
      {showCommandLine && <CommandLine />}
    </div>
  );
}

export default App;