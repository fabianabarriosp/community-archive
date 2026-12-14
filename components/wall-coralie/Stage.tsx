'use client';
// Coralie — a 1920 × 1080 stage that scales to whatever projector or screen it runs on.
// Inside you can use plain pixels; the stage keeps them in proportion.
import { useEffect, useState, type ReactNode } from 'react';
import './wall-coralie.css';

export const WW = 1920, WH = 1080;

export default function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / WW, window.innerHeight / WH));
    fit(); window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="wc-stage">
      <div className="wc-canvas" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>{children}</div>
    </div>
  );
}
