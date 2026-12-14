// SHARED — change only together with Coralie.
import './ui.css';

export default function NumberBadge({ n, dark, xl }: { n: number | string; dark?: boolean; xl?: boolean }) {
  return <span className={`ui-number${dark ? ' ui-number--dark' : ''}${xl ? ' ui-number--xl' : ''}`}>{n}</span>;
}
