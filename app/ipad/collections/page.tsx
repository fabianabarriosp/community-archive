// (P) Collections overview (Coralie).  URL: /ipad/collections  ·  /ipad/collections?sound=1
import IpadShell from '@/components/ui/IpadShell';
import CollectionsOverview from '@/components/ipad/coralie/CollectionsOverview';

export default async function Page({ searchParams }: { searchParams: Promise<{ sound?: string }> }) {
  const { sound } = await searchParams;
  return (
    <IpadShell back="/ipad/discover" crumb={sound ? 'Discover · Sound' : 'Discover · All collections'}>
      <CollectionsOverview soundOnly={!!sound} />
    </IpadShell>
  );
}
