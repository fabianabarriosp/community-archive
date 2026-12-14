// Fabiana — numbered "what happens next" list.
import NumberBadge from '@/components/ui/NumberBadge';
import './phone.css';

export default function Steps({ items }: { items: string[] }) {
  return (
    <ol className="ph-steps">
      {items.map((t, i) => <li key={i}><NumberBadge n={i + 1} dark />{t}</li>)}
    </ol>
  );
}
