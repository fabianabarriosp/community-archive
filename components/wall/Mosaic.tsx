// Wall background: the whole archive, faded back.
// (Coralie's overview uses a mosaic too — agree together if you want to share one version.)
import { memories } from '@/lib/memories';
import './wall.css';

export default function Mosaic({ opacity = 0.15 }: { opacity?: number }) {
  const images = memories.map(m => (m.type === 'photo' ? m.src : m.cover)).filter(Boolean) as string[];
  const tiles = Array.from({ length: 120 }, (_, i) => images.length ? images[i % images.length] : undefined);
  return (
    <div className="wall-mosaic" style={{ opacity }} aria-hidden="true">
      {tiles.map((src, i) => <div key={i} className="wall-mosaic__tile" style={src ? { backgroundImage: `url(${src})` } : undefined} />)}
    </div>
  );
}
