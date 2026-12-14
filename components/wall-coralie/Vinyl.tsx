// Coralie — a record with the memory's picture as its label. Spins while the sound plays.
import './wall-coralie.css';

export default function Vinyl({ cover, size, spinning }: { cover?: string; size: number; spinning?: boolean }) {
  return (
    <div className={`wc-vinyl${spinning ? ' wc-vinyl--spin' : ''}`} style={{ width: size, height: size }} aria-hidden="true">
      <span className="wc-vinyl__label" style={cover ? { backgroundImage: `url(${cover})` } : undefined} />
    </div>
  );
}
