// I8 · One memory (Fabiana). Photo, video or music — depends on the memory.  URL: /ipad/memory?m=punks-1
import IpadShell from '@/components/ui/IpadShell';
import MemoryView from '@/components/ipad/fabiana/MemoryView';
import { getCollection, getMemory, memories, memoriesIn } from '@/lib/memories';

export default async function Page({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m } = await searchParams;
  const memory = getMemory(m) ?? memories[0];
  const collection = getCollection(memory.collectionId)!;
  const items = memoriesIn(collection.id);
  const i = items.findIndex(x => x.id === memory.id);
  return (
    <IpadShell back={`/ipad/collection?c=${collection.id}`} crumb={`${collection.title} · ${collection.decade}`} onWall={memory.title}>
      <MemoryView memory={memory} collection={collection} number={i + 1} total={items.length} prevId={items[i - 1]?.id} nextId={items[i + 1]?.id} />
    </IpadShell>
  );
}
