import React, { useEffect, useRef } from 'react';

const IndianFlag3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;
    const waves = [];

    // Create wave particles
    for (let i = 0; i < 150; i++) {
      waves.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: Math.random() * 2 - 1,
        speedY: Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }

    const drawWave = (ctx, startY, height, phase) => {
      ctx.beginPath();
      ctx.moveTo(0, startY);

      for (let x = 0; x <= canvas.width; x += 10) {
        const y = startY + Math.sin(x * 0.01 + phase) * 20 + height / 2;
        ctx.lineTo(x, y);
      }

      ctx.lineTo(canvas.width, startY + height);
      ctx.lineTo(0, startY + height);
      ctx.closePath();
      ctx.fill();
    };

    const drawAshokaChakra = (ctx, x, y, time) => {
      const radius = 40;
      const spokes = 24;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 0.5);

      ctx.strokeStyle = 'rgba(0, 0, 128, 0.3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < spokes; i++) {
        const angle = (Math.PI * 2 * i) / spokes;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(0, 0, 128, 0.4)';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.02;

      const sectionHeight = canvas.height / 3;

      ctx.fillStyle = 'rgba(255, 153, 51, 0.3)';
      drawWave(ctx, 0, sectionHeight, time);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      drawWave(ctx, sectionHeight, sectionHeight, time + 1);

      ctx.fillStyle = 'rgba(19, 136, 8, 0.3)';
      drawWave(ctx, sectionHeight * 2, sectionHeight, time + 2);

      waves.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.phase += 0.05;

        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.y > canvas.height) particle.y = 0;

        const wobble = Math.sin(particle.phase) * 10;

        if (particle.y < sectionHeight) {
          ctx.fillStyle = 'rgba(255, 153, 51, 0.6)';
        } else if (particle.y < sectionHeight * 2) {
          ctx.fillStyle = 'rgba(0, 0, 128, 0.6)';
        } else {
          ctx.fillStyle = 'rgba(19, 136, 8, 0.6)';
        }

        ctx.beginPath();
        ctx.arc(particle.x + wobble, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // ✅ FIXED LINE
      drawAshokaChakra(ctx, canvas.width / 2, canvas.height / 2, time);

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-40"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
};

export default IndianFlag3D;
