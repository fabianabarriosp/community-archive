// (P) Empty Result (Coralie).  URL: /ipad/empty?place=Woensel-Noord  ·  /ipad/empty?decade=2010s
import IpadShell from '@/components/ui/IpadShell';
import EmptyResult from '@/components/ipad/coralie/EmptyResult';

export default async function Page({ searchParams }: { searchParams: Promise<{ place?: string; decade?: string }> }) {
  const { place, decade } = await searchParams;
  return (
    <IpadShell back="/ipad/discover" crumb={`Discover · ${place ?? decade ?? 'Nothing yet'}`}>
      <EmptyResult place={place} decade={decade} />
    </IpadShell>
  );
}
