// Coralie — the one navigation bar at the bottom of the map and the lists (same on both, user test 2).
import Link from 'next/link';
import './coralie.css';

export type HotbarItem = 'map' | 'events' | 'scenes' | 'all' | 'sound';

const ITEMS: [HotbarItem, string, string][] = [
  ['map', 'Map', '/ipad/discover'],
  ['events', 'Events', '/ipad/collections?from=events'],
  ['scenes', 'Subcultures', '/ipad/collections?from=scenes'],
  ['all', 'All', '/ipad/collections'],
  ['sound', 'Sound', '/ipad/collections?sound=1'],
];

export default function Hotbar({ active }: { active: HotbarItem }) {
  return (
    <nav className="ipc-hotbar" aria-label="Browse">
      {ITEMS.map(([key, label, href]) => (
        <Link key={key} href={href} className={key === active ? 'ipc-hotbar--on' : undefined} aria-current={key === active ? 'page' : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
