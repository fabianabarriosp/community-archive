// SHARED — change only together with Coralie.
import type { CSSProperties } from 'react';
import NumberBadge from './NumberBadge';
import './ui.css';

type Props = { image?: string; caption: string; meta?: string; number?: number; onWall?: boolean };

// If the image file doesn't exist yet you just see a grey placeholder.
export default function Card({ image, caption, meta, number, onWall }: Props) {
  const style: CSSProperties | undefined = image ? { backgroundImage: `url(${image})` } : undefined;
  return (
    <figure className={`ui-card${onWall ? ' ui-card--onwall' : ''}`} style={{ margin: 0 }}>
      <div className="ui-card__image" style={style}>
        {number != null && <span className="ui-card__number"><NumberBadge n={number} /></span>}
      </div>
      <figcaption className="ui-card__caption">{caption}</figcaption>
      {meta && <span className="ui-card__meta">{meta}</span>}
    </figure>
  );
}
