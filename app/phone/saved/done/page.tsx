// P3 · "Saved" confirmation — opens after scanning "Save to my phone".  URL: /phone/saved/done?c=punks-at-the-pub
import PhoneShell from '@/components/phone/PhoneShell';
import SavedRow from '@/components/phone/SavedRow';
import DoneIcon from '@/components/phone/DoneIcon';
import Heading from '@/components/ui/Heading';
import Button from '@/components/ui/Button';
import { collections, getCollection, memoriesIn } from '@/lib/memories';

export default async function SavedDonePage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  const items = memoriesIn(collection.id);
  return (
    <PhoneShell center>
      <DoneIcon />
      <Heading title="Saved!" sub="This collection is on your phone now. Keep reading at home, no account needed." />
      <SavedRow collection={collection} count={items.length} thumb={items.find(m => m.type === 'photo')?.src} showButton={false} />
      <p className="ph-small">kb.nl/c/{collection.id}</p>
      <div className="ph-push" />
      <Button full href="/phone/saved">See all my saved collections</Button>
    </PhoneShell>
  );
}
