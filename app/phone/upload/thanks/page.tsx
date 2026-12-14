// P1 · Thank you, waiting for review.  URL: /phone/upload/thanks?c=punks-at-the-pub
import PhoneShell from '@/components/phone/PhoneShell';
import DoneIcon from '@/components/phone/DoneIcon';
import Steps from '@/components/phone/Steps';
import Heading from '@/components/ui/Heading';
import Tag from '@/components/ui/Tag';
import Button from '@/components/ui/Button';
import { collections, getCollection } from '@/lib/memories';

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const collection = getCollection(c) ?? collections[0];
  return (
    <PhoneShell center>
      <DoneIcon />
      <Heading title="Thank you!" sub="Your memory is waiting for review." />
      <div><Tag>Waiting for review</Tag></div>
      <Steps items={[
        'A librarian checks it within [number] days.',
        `Then it shows on the wall in ${collection.title}.`,
        'We e-mail you when it is live.',
      ]} />
      <div className="ph-push" />
      <Button variant="ghost" full href={`/phone/upload?c=${collection.id}`}>Add another memory</Button>
    </PhoneShell>
  );
}
