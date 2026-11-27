import React, { useEffect, useRef } from 'react';

interface FloatingLeavesProps {
  active: boolean;
}

export const FloatingLeaves: React.FC<FloatingLeavesProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const leaves = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 8 + Math.random() * 9,
      vy: 0.28 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.25,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.22,
      color: Math.random() > 0.25 ? '#6C8773' : '#B8965A',
    }));

    const start = performance.now();

    const drawLeaf = (size: number, color: string) => {
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.75, 0, 0, size);
      ctx.quadraticCurveTo(-size * 0.75, 0, 0, -size);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.85);
      ctx.lineTo(0, size * 0.85);
      ctx.strokeStyle = 'rgba(246, 243, 236, 0.5)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = (now - start) * 0.001;

      for (const leaf of leaves) {
        leaf.y += leaf.vy;
        leaf.x += leaf.vx + Math.sin(t + leaf.phase) * 0.35;
        leaf.rot += leaf.vRot;

        if (leaf.y > height + 24) {
          leaf.y = -24;
          leaf.x = Math.random() * width;
        }
        if (leaf.x < -24) leaf.x = width + 24;
        if (leaf.x > width + 24) leaf.x = -24;

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rot);
        ctx.globalAlpha = leaf.alpha;
        drawLeaf(leaf.size, leaf.color);
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 select-none"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};
