// I7 · Collection remote (Fabiana).  URL: /ipad/collection?c=punks-at-the-pub&p=1
import IpadShell from '@/components/ui/IpadShell';
import CollectionRemote from '@/components/ipad/fabiana/CollectionRemote';
import { collections, getCollection, memoriesIn } from '@/lib/memories';

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; p?: string }> }) {
  const { c, p } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  return (
    <IpadShell back="/ipad/discover" crumb={`${collection.theme} · ${collection.decade}`} onWall={collection.title}>
      <CollectionRemote collection={collection} items={memoriesIn(collection.id)} page={Number(p) || 1} />
    </IpadShell>
  );
}
