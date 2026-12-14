'use client';
// Fabiana — I11 QR code overlay: one design, four texts. Scanning it opens the phone screen.
import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './ipad.css';

export type QrVariant = 'save' | 'add' | 'open' | 'removal';

const TEXT: Record<QrVariant, { title: string; text: string; path: (c?: string, m?: string) => string }> = {
  save: { title: 'Save this collection to your phone', text: 'Keep reading at home. No account needed.', path: c => `/phone/saved/done?c=${c}` },
  add: { title: 'Add your memory with your phone', text: 'The upload page opens with the collection already filled in.', path: c => `/phone/upload?c=${c}` },
  open: { title: 'Open your saved collection', text: 'Your saved list opens on your phone. Tap one to show it on the wall.', path: () => '/phone/saved' },
  removal: { title: 'Is this you?', text: 'Ask us to remove or blur this memory. A librarian checks every request.', path: (_c, m) => `/phone/removal?m=${m}` },
};

type Props = { variant: QrVariant; collectionId?: string; memoryId?: string; onClose: () => void };

export default function QrSheet({ variant, collectionId, memoryId, onClose }: Props) {
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);
  const t = TEXT[variant];
  const url = origin + t.path(collectionId, memoryId);
  const onLocalhost = origin.includes('localhost') || origin.includes('127.0.0.1');

  return (
    <div className="ipf-overlay" onClick={onClose}>
      <div className="ipf-sheet" role="dialog" aria-modal="true" aria-label={t.title} onClick={e => e.stopPropagation()}>
        <div className="ipf-sheet__qr">{origin && <QRCodeSVG value={url} size={200} />}</div>
        <div className="ipf-sheet__text">
          <span className="ipf-kicker">Scan with your phone camera</span>
          <h2>{t.title}</h2>
          <p>{t.text}</p>
          <p className="ipf-sheet__link">{url}</p>
          {onLocalhost && <p className="ipf-sheet__warn">Your phone can’t open “localhost”. Open this iPad page with the Network address from the terminal (http://192.168…:3000).</p>}
        </div>
        <button className="ipf-sheet__close" onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>
  );
}
