// I9 · Add your memory (Fabiana).  URL: /ipad/add?c=punks-at-the-pub
import IpadShell from '@/components/ui/IpadShell';
import AddChooser from '@/components/ipad/fabiana/AddChooser';
import { collections, getCollection } from '@/lib/memories';

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  return (
    <IpadShell back={`/ipad/collection?c=${collection.id}`} crumb={`${collection.title} · Add your memory`}>
      <AddChooser collection={collection} />
    </IpadShell>
  );
}
