// (P) Discover map (Coralie).  URL: /ipad/discover  ·  /ipad/discover?decade=1970s
import IpadShell from '@/components/ui/IpadShell';
import Discover from '@/components/ipad/coralie/Discover';

export default async function Page({ searchParams }: { searchParams: Promise<{ decade?: string }> }) {
  const { decade } = await searchParams;
  return (
    <IpadShell back="/ipad" crumb="Discover · Map">
      <Discover startDecade={decade ?? null} />
    </IpadShell>
  );
}
