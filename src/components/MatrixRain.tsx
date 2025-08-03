import React, { useEffect, useRef, useState } from 'react';

interface MatrixRainProps {
  onAnimationComplete: () => void;
  duration?: number;
}

const MatrixRain: React.FC<MatrixRainProps> = ({ onAnimationComplete, duration }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>(Date.now());
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    // Reset start time when component mounts
    startTimeRef.current = Date.now();
    setOpacity(1);
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');

    const fontSize = window.innerWidth <= 768 ? 12 : 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const animationDuration = duration || (window.innerWidth <= 768 ? 3000 : 4000);
    const animationDuration = duration || (window.innerWidth <= 768 ? 3000 : 3000);
    const fadeStartTime = animationDuration - 700; // Start fading 0.7 seconds before end

    const draw = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTimeRef.current;

      // Handle fade out
      if (elapsed >= fadeStartTime) {
        const fadeProgress = (elapsed - fadeStartTime) / 700; // 0.7 second fade
        // Use easeOut curve for smoother fade
        const easedProgress = 1 - Math.pow(1 - fadeProgress, 3);
        const newOpacity = Math.max(0, 1 - easedProgress);
        setOpacity(newOpacity);
      }

      // Check if animation should complete
      if (elapsed >= animationDuration) {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        onAnimationComplete();
        return;
      }

      // Fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff00';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Pick random character
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Draw character
        ctx.fillStyle = '#00ff00';
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        // Add trailing effect
        for (let j = 1; j < 8; j++) {
          if (drops[i] - j > 0) {
            ctx.fillStyle = `rgba(0, 255, 0, ${0.8 - j * 0.1})`;
            const trailChar = charArray[Math.floor(Math.random() * charArray.length)];
            ctx.fillText(trailChar, i * fontSize, (drops[i] - j) * fontSize);
          }
        }

        // Reset drop when it goes off screen or randomly
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    // Start the animation
    animationRef.current = requestAnimationFrame(draw);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [onAnimationComplete, duration]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 bg-black z-50 transition-opacity duration-1000"
      style={{ opacity }}
      style={{ display: 'block' }}
    />
  );
};

export default MatrixRain;