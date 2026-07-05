import { useEffect, useRef, useState } from 'react';
import { useViewport } from 'reactflow';

export const ProximityDotBackground = () => {
  const canvasRef = useRef(null);
  const { x, y, zoom } = useViewport();
  const [mouse, setMouse] = useState({ x: null, y: null });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      const parent = canvasRef.current?.parentElement;
      if (!parent) return;
      setDimensions({ width: parent.clientWidth, height: parent.clientHeight });
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const parent = canvasRef.current?.closest('.pipeline-canvas-wrapper');
    if (!parent) return;

    const onMove = (e) => {
      const rect = parent.getBoundingClientRect();
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    const onLeave = () => setMouse({ x: null, y: null });

    parent.addEventListener('mousemove', onMove);
    parent.addEventListener('mouseleave', onLeave);
    return () => {
      parent.removeEventListener('mousemove', onMove);
      parent.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    const gap = 24;
    const scaledGap = gap * zoom;

    // Only draw dots that fall within the current viewport — skipping off-screen
    // tiles is the main perf win here, especially at low zoom where scaledGap is tiny
    const startCol = Math.floor(-x / scaledGap) - 1;
    const endCol   = Math.ceil((dimensions.width - x) / scaledGap) + 1;
    const startRow = Math.floor(-y / scaledGap) - 1;
    const endRow   = Math.ceil((dimensions.height - y) / scaledGap) + 1;

    for (let col = startCol; col <= endCol; col++) {
      for (let row = startRow; row <= endRow; row++) {
        const dotX = col * scaledGap + x;
        const dotY = row * scaledGap + y;

        let radius = 1 * zoom;
        let opacity = 0.16;

        if (mouse.x !== null && mouse.y !== null) {
          const dist = Math.hypot(dotX - mouse.x, dotY - mouse.y);
          if (dist < 240) {
            // Quadratic ease so the effect drops off sharply outside the spotlight
            const eased = Math.pow(1 - dist / 240, 2);
            radius = (1 + 4.5 * eased) * zoom;
            opacity = 0.16 + 0.44 * eased;
          }
        }

        ctx.fillStyle = `rgba(148, 163, 184, ${opacity})`;
        ctx.beginPath();
        ctx.arc(dotX, dotY, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [x, y, zoom, mouse, dimensions]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        width: '100%',
        height: '100%',
      }}
    />
  );
};
