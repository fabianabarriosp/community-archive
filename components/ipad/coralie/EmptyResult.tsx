'use client';
// Coralie — (P) Empty Result. Nothing from this place or decade yet: invite people to add the first memory.

import { useEffect } from 'react';
import Button from '@/components/ui/Button';
import StillThere from './StillThere';
import { leaveWall, sendWall } from './wall';
import './coralie.css';

export default function EmptyResult({ place, decade }: { place?: string; decade?: string }) {
  const what = place && decade ? `${place} in the ${decade}` : place || (decade ? `the ${decade}` : 'here');
  useEffect(() => { sendWall({ screen: 'empty', district: place, decade }); }, [place, decade]);
  useEffect(() => () => leaveWall(), []);

  return (
    <div className="ipc-empty">
      <section className="ipc-empty__card">
        <div className="ipc-empty__frames" aria-hidden="true"><span /><span /><span /></div>
        <h1 className="ipc-title">No memories from<br />{what} yet</h1>
        <p className="ipc-empty__text">Did you grow up here, work here, go out here?<br />Be the first to put {place || 'it'} on the wall.</p>
        <div className="ipc-empty__buttons">
          <Button href="/ipad/add">Add the first one</Button>
          <Button variant="ghost" href="/ipad/discover">Back to map</Button>
        </div>
      </section>
      <StillThere />
    </div>
  );
}
