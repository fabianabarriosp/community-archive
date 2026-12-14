// P1 · Upload form — opens after scanning "Add your memory".  URL: /phone/upload?c=punks-at-the-pub
import PhoneShell from '@/components/phone/PhoneShell';
import UploadForm from '@/components/phone/UploadForm';
import Heading from '@/components/ui/Heading';
import { collections, getCollection } from '@/lib/memories';

export default async function UploadPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  return (
    <PhoneShell>
      <Heading size="m" kicker={`${collection.title} · ${collection.decade}`} title="Add your memory"
        sub="A librarian checks it before it shows on the wall." />
      <UploadForm collection={collection} />
    </PhoneShell>
  );
}
