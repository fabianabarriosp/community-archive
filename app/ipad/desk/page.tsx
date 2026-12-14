// I10 · Library desk instructions (Fabiana), for people without a smartphone.  URL: /ipad/desk?c=punks-at-the-pub
import IpadShell from '@/components/ui/IpadShell';
import Heading from '@/components/ui/Heading';
import NumberBadge from '@/components/ui/NumberBadge';
import Button from '@/components/ui/Button';
import { collections, getCollection } from '@/lib/memories';
import '@/components/ipad/fabiana/ipad.css';

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  const steps = [
    'Bring your photo, cassette, recipe or letter to the desk at [where the desk is].',
    'We scan it while you wait. You take the original home again.',
    `Tell us the story behind it. We add it to ${collection.title} for you.`,
  ];
  return (
    <IpadShell back={`/ipad/add?c=${collection.id}`} crumb={`${collection.title} · At the desk`}>
      <Heading title="Bring it to the library desk" kicker="No smartphone needed" />
      <div className="ipf-desk">
        <ol>{steps.map((s, i) => <li key={i}><NumberBadge n={i + 1} dark />{s}</li>)}</ol>
        <div className="ipf-days">
          <span className="ipf-kicker" style={{ color: 'var(--ink)' }}>Collection days</span>
          <p>[Days and times], or ask at the desk whenever the library is open.</p>
        </div>
      </div>
      <div><Button variant="ghost" href={`/ipad/collection?c=${collection.id}`}>Back to the collection</Button></div>
    </IpadShell>
  );
}
