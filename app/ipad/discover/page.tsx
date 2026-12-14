// (P) Discover map + Timeline (Coralie).  URL: /ipad/discover  ·  /ipad/discover?decade=1970s  ·  /ipad/discover?list=closed
import IpadShell from '@/components/ui/IpadShell';
import Discover from '@/components/ipad/coralie/Discover';

export default async function Page({ searchParams }: { searchParams: Promise<{ decade?: string; list?: string }> }) {
  const { decade, list } = await searchParams;
  return (
    <IpadShell back="/ipad" crumb="Discover · Map">
      <Discover startDecade={decade ?? null} startList={list !== 'closed'} />
    </IpadShell>
  );
}
