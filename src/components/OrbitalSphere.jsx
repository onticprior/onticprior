import React, { useEffect, useRef } from 'react';

/** Animated cyan-and-cobalt particle sphere matching the Login split screen reference. */
export default function OrbitalSphere({ size = 280 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const points = [];
    const total = 260;
    for (let i = 0; i < total; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({ phi, theta, glow: (i % 7) === 0 });
    }

    let raf = 0;
    let angle = 0;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.36;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      // Center aura
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.35);
      grad.addColorStop(0, 'rgba(34, 211, 238, 0.25)');
      grad.addColorStop(0.55, 'rgba(37, 99, 235, 0.12)');
      grad.addColorStop(1, 'rgba(2, 7, 20, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Subtle tilted orbital ellipse
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35);
      ctx.strokeStyle = 'rgba(56, 232, 255, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const p of points) {
        const t = p.theta + angle;
        const x = radius * Math.sin(p.phi) * Math.cos(t);
        const y = radius * Math.cos(p.phi);
        const z = radius * Math.sin(p.phi) * Math.sin(t);
        const depth = (z + radius) / (2 * radius);
        const alpha = 0.18 + depth * 0.78;
        const dotR = p.glow ? 1.8 + depth * 1.2 : 0.9 + depth * 0.9;
        ctx.fillStyle = p.glow ? `rgba(125, 242, 255, ${alpha})` : `rgba(56, 189, 248, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(cx + x, cy + y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      angle += 0.0045;
      raf = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(raf);
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, display: 'block' }}
      aria-hidden="true"
    />
  );
}
