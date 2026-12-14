// Bottom-left title on the wall: decade (in its own font) + collection name.
import Decade from '@/components/ui/Decade';
import './wall.css';

export default function WallTitle({ decade, title, note }: { decade: string; title: string; note?: string }) {
  return (
    <div className="wall-title">
      <Decade decade={decade} size={0} color="var(--lime)" />
      <div>
        <h1 className="wall-title__name">{title}</h1>
        {note && <p className="wall-title__note">{note}</p>}
      </div>
    </div>
  );
}
