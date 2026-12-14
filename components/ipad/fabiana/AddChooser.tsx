'use client';
// Fabiana — I9 Add your memory: with my phone (QR) or at the library desk.
import Link from 'next/link';
import { useState } from 'react';
import Heading from '@/components/ui/Heading';
import { setWallState } from '@/lib/wall-state';
import type { Collection } from '@/lib/memories';
import QrSheet from './QrSheet';
import './ipad.css';

export default function AddChooser({ collection }: { collection: Collection }) {
  const [qr, setQr] = useState(false);
  function phone() { setQr(true); setWallState({ screen: 'adding', collectionId: collection.id }); }
  return (
    <>
      <Heading title="How do you want to add it?" kicker={`Adding to ${collection.title} · ${collection.decade}`} sub="A photo, a song, a short video or a story." />
      <div className="ipf-options">
        <button className="ipf-option ipf-option--main" onClick={phone}>
          <span className="ipf-option__icon" aria-hidden="true">📱</span>
          <p className="ipf-option__title">With my phone</p>
          <p className="ipf-option__text">Scan a code and upload it from your phone. It takes about two minutes.</p>
        </button>
        <Link href={`/ipad/desk?c=${collection.id}`} className="ipf-option">
          <span className="ipf-option__icon" aria-hidden="true">🗂️</span>
          <p className="ipf-option__title">At the library desk</p>
          <p className="ipf-option__text">No smartphone? Bring your photo or tape and we scan it for you.</p>
        </Link>
      </div>
      <p className="ipf-note">✓ A librarian checks every memory before it shows. You choose who can see it: only here, or online too.</p>
      {qr && <QrSheet variant="add" collectionId={collection.id} onClose={() => setQr(false)} />}
    </>
  );
}
