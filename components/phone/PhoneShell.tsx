// Fabiana — the frame around every phone screen (opens after scanning a QR code).
import type { ReactNode } from 'react';
import './phone.css';

export default function PhoneShell({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <div className="ph-shell">
      <header className="ph-bar"><span className="ph-bar__dot" aria-hidden="true" />KB · Memories of Eindhoven</header>
      <main className={`ph-main${center ? ' ph-main--center' : ''}`}>{children}</main>
    </div>
  );
}
