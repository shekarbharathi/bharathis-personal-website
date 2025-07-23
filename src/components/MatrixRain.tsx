import React, { useEffect, useRef } from 'react';

interface MatrixRainProps {
  onAnimationComplete: () => void;
}

const MatrixRain: React.FC<MatrixRainProps> = ({ onAnimationComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const isStoppedRef = useRef(false);

  useEffect(() => {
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

    // Matrix characters - mix of numbers, letters, and katakana
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');

    const fontSize = window.innerWidth <= 768 ? 12 : 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    let animationId: number;
    let startTime = Date.now();

    const draw = () => {
      // Check if animation should be stopped
      if (isStoppedRef.current) {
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

        // Add trailing effect with different opacities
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

      // Stop animation after 3 seconds on mobile, 4 seconds on desktop
      const animationDuration = window.innerWidth <= 768 ? 3000 : 4000;
      if (Date.now() - startTime > animationDuration) {
        isStoppedRef.current = true;
        cancelAnimationFrame(animationId);
        onAnimationComplete();
        return;
      }

      animationId = requestAnimationFrame(draw);
      animationRef.current = animationId;
    };

    draw();

    return () => {
      isStoppedRef.current = true;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [onAnimationComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 bg-black z-50"
      style={{ display: 'block' }}
    />
  );
};

export default MatrixRain;