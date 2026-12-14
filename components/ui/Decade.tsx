// SHARED — change only together with Coralie.
// Shows a decade ("1980s") in its own typeface — see decadeFont in lib/tokens.ts.
import { decadeFont } from '@/lib/tokens';
import './ui.css';

export default function Decade({ decade, size = 120, color }: { decade: string; size?: number | string; color?: string }) {
  return (
    <span className="ui-decade" style={{ fontFamily: decadeFont[decade] ?? 'inherit', fontSize: size || '7.3vw', color }}>
      {decade}
    </span>
  );
}
