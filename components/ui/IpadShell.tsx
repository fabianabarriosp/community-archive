// SHARED — change only together with Coralie.
// Frame for every iPad screen: back, home, "where am I" pill and the "On the wall" pill (like Coralie's header).
import Link from 'next/link';
import type { ReactNode } from 'react';
import './ui.css';

type Props = { back?: string; crumb: string; onWall?: string; children: ReactNode };

const Arrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>;
const Home = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /></svg>;

export default function IpadShell({ back = '/', crumb, onWall, children }: Props) {
  return (
    <div className="ui-ipad">
      <header className="ui-ipad__head">
        <Link href={back} className="ui-ipad__circle" aria-label="Back"><Arrow /></Link>
        <Link href="/" className="ui-ipad__circle" aria-label="Start again"><Home /></Link>
        <span className="ui-ipad__crumb"><span className="ui-ipad__crumb-dot" aria-hidden="true" />{crumb}</span>
        {onWall ? <span className="ui-ipad__wall"><span className="ui-tag__dot" aria-hidden="true" /><b>On the wall</b>{onWall}</span> : <span style={{ flex: 1 }} />}
        <span className="ui-ipad__spacer" />
      </header>
      <main className="ui-ipad__body">{children}</main>
    </div>
  );
}
