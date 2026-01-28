import { useEffect, useRef } from 'react';

export default function AbstractVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let centerX = 0;
    let centerY = 0;
    const particles: Array<{
      x: number;
      y: number;
      angle: number;
      radius: number;
      speed: number;
      size: number;
      opacity: number;
    }> = [];

    const particleCount = 250;

    const initializeParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount;
        const radius = 180 + Math.random() * 80;
        particles.push({
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          angle: angle,
          radius: radius,
          speed: 0.0002 + Math.random() * 0.0005,
          size: 1 + Math.random() * 2,
          opacity: 0.3 + Math.random() * 0.7,
        });
      }
    };

    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      centerX = canvas.offsetWidth / 2;
      centerY = canvas.offsetHeight / 2;
      initializeParticles();
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    let animationId: number;
    let time = 0;
    let mouseX = canvas.offsetWidth / 2;
    let mouseY = canvas.offsetHeight / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    document.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      time += 0.5;

      particles.forEach((particle, i) => {
        particle.angle += particle.speed;
        const wave = Math.sin(time * 0.001 + i * 0.1) * 20;
        particle.x = centerX + Math.cos(particle.angle) * (particle.radius + wave);
        particle.y = centerY + Math.sin(particle.angle) * (particle.radius + wave);

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 2
        );

        const hue = (i / particleCount) * 60 + 320;
        gradient.addColorStop(0, `hsla(${hue}, 80%, 60%, ${particle.opacity})`);
        gradient.addColorStop(1, `hsla(${hue}, 80%, 60%, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 80) {
            const opacity = (1 - distance / 80) * 0.15;
            ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      const glowGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        120,
        centerX,
        centerY,
        320
      );
      glowGradient.addColorStop(0, 'rgba(255, 120, 80, 0.15)');
      glowGradient.addColorStop(0.5, 'rgba(200, 80, 255, 0.08)');
      glowGradient.addColorStop(1, 'rgba(100, 50, 255, 0)');

      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      const mouseLight = ctx.createRadialGradient(
        mouseX,
        mouseY,
        0,
        mouseX,
        mouseY,
        150
      );
      mouseLight.addColorStop(0, 'rgba(200, 150, 255, 0.5)');
      mouseLight.addColorStop(0.4, 'rgba(180, 120, 255, 0.25)');
      mouseLight.addColorStop(1, 'rgba(150, 100, 255, 0)');

      ctx.fillStyle = mouseLight;
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
