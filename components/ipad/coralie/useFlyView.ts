'use client';
// Coralie — map view with a smooth "fly to" (used when you tap a photo or a row in the list).
import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_VIEW, type View } from './geo';
import { clampView } from './CityMap';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function useFlyView(initial: View = DEFAULT_VIEW) {
  const [view, setViewState] = useState<View>(initial);
  const current = useRef(view);
  const raf = useRef<number | null>(null);

  const setView = useCallback((v: View) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    current.current = v;
    setViewState(v);
  }, []);

  const flyTo = useCallback((target: View, ms = 650) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const from = current.current, to = clampView(target), t0 = performance.now();
    const step = (now: number) => {
      const p = ease(Math.min(1, (now - t0) / ms));
      const v = { x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p, w: from.w + (to.w - from.w) * p, h: from.h + (to.h - from.h) * p };
      current.current = v; setViewState(v);
      raf.current = p < 1 ? requestAnimationFrame(step) : null;
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  /** Zoom around the middle of the screen: factor < 1 zooms in. */
  const zoomBy = useCallback((factor: number) => {
    const v = current.current, w = v.w * factor, h = v.h * factor;
    flyTo({ x: v.x + (v.w - w) / 2, y: v.y + (v.h - h) / 2, w, h }, 300);
  }, [flyTo]);

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  return { view, setView, flyTo, zoomBy };
}
