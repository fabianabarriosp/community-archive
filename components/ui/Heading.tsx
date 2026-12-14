// SHARED — change only together with Coralie.
import './ui.css';

type Props = { kicker?: string; title: string; sub?: string; size?: 'l' | 'm'; as?: 'h1' | 'h2' };

export default function Heading({ kicker, title, sub, size = 'l', as: H = 'h1' }: Props) {
  return (
    <div className={`ui-heading ui-heading--${size}`}>
      {kicker && <p className="ui-heading__kicker">{kicker}</p>}
      <H className="ui-heading__title">{title}</H>
      {sub && <p className="ui-heading__sub">{sub}</p>}
    </div>
  );
}
