'use client';
// Fabiana — one saved collection. "Show" puts it on the wall.
import { useState } from 'react';
import { setWallState } from '@/lib/wall-state';
import type { Collection } from '@/lib/memories';
import './phone.css';

export default function SavedRow({ collection, count, thumb, showButton = true }: { collection: Collection; count: number; thumb?: string; showButton?: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="ph-row">
      <div className="ph-row__thumb" style={thumb ? { backgroundImage: `url(${thumb})` } : undefined} />
      <div className="ph-row__text">
        <p className="ph-row__title">{collection.title}</p>
        <p className="ph-row__meta">{collection.theme} · {collection.decade} · {count} memories</p>
      </div>
      {showButton && (
        <button
          className={`ph-row__show${shown ? ' ph-row__show--done' : ''}`}
          onClick={() => { setWallState({ screen: 'collection', collectionId: collection.id, page: 1 }); setShown(true); }}
        >{shown ? 'On the wall' : 'Show'}</button>
      )}
    </div>
  );
}
