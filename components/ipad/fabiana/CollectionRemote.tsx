'use client';
// Fabiana — I7 Collection: the remote for an opened collection (page 1 and page 2).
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

const PER_PAGE = 6;

export default function CollectionRemote({ collection, items, page }: { collection: Collection; items: Memory[]; page: number }) {
  const pages = Math.max(1, Math.ceil((items.length + 1) / PER_PAGE)); // +1 = room for the "add yours" tile
  const p = Math.min(Math.max(page, 1), pages);
  const shown = items.slice((p - 1) * PER_PAGE, p * PER_PAGE);
  const [qr, setQr] = useState(false);

  useEffect(() => { setWallState({ screen: 'collection', collectionId: collection.id, page: p }); }, [collection.id, p]);

  return (
    <>
      <div className="ipf-head">
        <Heading title={collection.title} kicker={`${items.length} memories · ${collection.place}`} sub="Tap a number to show it big on the wall." />
        <Decade decade={collection.decade} size={96} />
      </div>

      <div className="ipf-grid">
        {shown.map((m, i) => (
          <Link key={m.id} href={`/ipad/memory?m=${m.id}`}>
            <Card image={m.type === 'photo' ? m.src : m.cover} caption={m.title}
              meta={`${m.type}${m.duration ? ' · ' + m.duration : ''} · shared by ${m.sharedBy}`} number={(p - 1) * PER_PAGE + i + 1} />
          </Link>
        ))}
        {shown.length < PER_PAGE && (
          <Link href={`/ipad/add?c=${collection.id}`} className="ipf-invite">
            <strong>That’s all {items.length}</strong>
            <span>Were you there too? Add yours →</span>
          </Link>
        )}
      </div>

      <div className="ipf-bar">
        <Button variant="ghost" href="/">Back to collections</Button>
        <span className="ipf-bar__push" />
        <div className="ipf-pager">
          <Link href={`/ipad/collection?c=${collection.id}&p=${p - 1}`} className={`ipf-arrow${p === 1 ? ' ipf-arrow--off' : ''}`} aria-label="Previous page">←</Link>
          {Array.from({ length: pages }, (_, i) => <span key={i} className={`ipf-pager__dot${i + 1 === p ? ' ipf-pager__dot--on' : ''}`} />)}
          <span>Page {p} of {pages}</span>
          <Link href={`/ipad/collection?c=${collection.id}&p=${p + 1}`} className={`ipf-arrow${p === pages ? ' ipf-arrow--off' : ''}`} aria-label="Next page">→</Link>
        </div>
        <span className="ipf-bar__push" />
        <Button variant="secondary" onClick={() => setQr(true)}>Save to my phone</Button>
        <Button href={`/ipad/add?c=${collection.id}`}>+ Add your memory</Button>
      </div>

      {qr && <QrSheet variant="save" collectionId={collection.id} onClose={() => setQr(false)} />}
    </>
  );
}
