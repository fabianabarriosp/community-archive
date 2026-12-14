// (P) Collection with sound (Coralie).  URL: /ipad/sound?c=carnaval-at-home
import IpadShell from '@/components/ui/IpadShell';
import SoundCollection from '@/components/ipad/coralie/SoundCollection';
import { collections, getCollection, memories } from '@/lib/memories';

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const withSound = collections.find(x => memories.some(m => m.collectionId === x.id && m.type === 'audio'));
  const collection = getCollection(c) ?? withSound ?? collections[0];
  return (
    <IpadShell back="/ipad/discover" crumb={`${collection.theme} · ${collection.decade}`}>
      <SoundCollection collection={collection} />
    </IpadShell>
  );
}
