'use client';
// Fabiana — I7 Collection: the remote for an opened collection.
// User test 2 changes (Coralie): one grid that scrolls down (no pages, arrows or dots), smaller photos so more
// fit on screen, no numbers on the photos, one "Add your memory" button, no "Back to collections"
// (the back arrow in the header does that).
// The photos scroll all the way to the bottom of the screen; the two buttons float on top (no grey band behind them).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Heading from '@/components/ui/Heading';
import Decade from '@/components/ui/Decade';
import { setWallState } from '@/lib/wall-state';
import type { Collection, Memory } from '@/lib/memories';
import QrSheet from './QrSheet';
import './ipad.css';

export default function CollectionRemote({ collection, items }: { collection: Collection; items: Memory[]; page?: number }) {
  const [qr, setQr] = useState(false);

  useEffect(() => { setWallState({ screen: 'collection', collectionId: collection.id, page: 1 }); }, [collection.id]);

  return (
    <>
      <div className="ipf-head">
        <Heading title={collection.title} kicker={`${items.length} memories · ${collection.place}`} sub="Tap a photo to show it big on the wall." />
        <Decade decade={collection.decade} size={96} />
      </div>

      <div className="ipf-grid">
        {items.map(m => (
          <Link key={m.id} href={`/ipad/memory?m=${m.id}`}>
            <Card image={m.type === 'photo' ? m.src : m.cover} caption={m.title}
              meta={`${m.type === 'audio' ? '♪' : m.type}${m.duration ? ' · ' + m.duration : ''} · shared by ${m.sharedBy}`} />
          </Link>
        ))}
      </div>

      <div className="ipf-bar">
        <span className="ipf-bar__push" />
        <Button variant="secondary" onClick={() => setQr(true)}>Save to my phone</Button>
        <Button href={`/ipad/add?c=${collection.id}`}>+ Add your memory</Button>
      </div>

      {qr && <QrSheet variant="save" collectionId={collection.id} onClose={() => setQr(false)} />}
    </>
  );
}
