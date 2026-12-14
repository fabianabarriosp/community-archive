// P2 · Removal request — opens after scanning "Is this you?".  URL: /phone/removal?m=punks-1
import PhoneShell from '@/components/phone/PhoneShell';
import RemovalForm from '@/components/phone/RemovalForm';
import Heading from '@/components/ui/Heading';
import { getCollection, getMemory, memories } from '@/lib/memories';

export default async function RemovalPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m } = await searchParams;
  const memory = getMemory(m) ?? memories[0];
  const collection = getCollection(memory.collectionId);
  const image = memory.type === 'photo' ? memory.src : memory.cover;
  return (
    <PhoneShell>
      <Heading size="m" title="Is this you?" sub="It is hidden from the wall while a librarian checks your request." />
      <div className="ph-row">
        <div className="ph-row__thumb" style={image ? { backgroundImage: `url(${image})` } : undefined} />
        <div className="ph-row__text">
          <p className="ph-row__title">{memory.title}</p>
          <p className="ph-row__meta">{collection?.title} · {memory.decade}</p>
        </div>
      </div>
      <RemovalForm memoryId={memory.id} />
    </PhoneShell>
  );
}
