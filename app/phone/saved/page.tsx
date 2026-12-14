// P3 · My saved collections.  URL: /phone/saved
import PhoneShell from '@/components/phone/PhoneShell';
import SavedRow from '@/components/phone/SavedRow';
import Heading from '@/components/ui/Heading';
import Tag from '@/components/ui/Tag';
import { collections, memoriesIn } from '@/lib/memories';

export default function SavedPage() {
  // Prototype: we pretend every collection is saved.
  return (
    <PhoneShell>
      <div><Tag>Linked to the wall</Tag></div>
      <Heading size="m" title="My saved collections" sub="Tap Show to put one on the wall." />
      {collections.map(c => {
        const items = memoriesIn(c.id);
        const thumb = items.find(m => m.type === 'photo')?.src;
        return <SavedRow key={c.id} collection={c} count={items.length} thumb={thumb} />;
      })}
      <p className="ph-small">Signed in as [name]. Your list is also on kb.nl/mijn at home.</p>
    </PhoneShell>
  );
}
