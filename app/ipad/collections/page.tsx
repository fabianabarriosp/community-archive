// (P) Collections overview (Coralie).  URL: /ipad/collections  ·  ?from=events (Event list)  ·  ?from=scenes (Sub-culture list)  ·  ?decade=1970s  ·  ?sound=1
import IpadShell from '@/components/ui/IpadShell';
import CollectionsOverview from '@/components/ipad/coralie/CollectionsOverview';

export default async function Page({ searchParams }: { searchParams: Promise<{ sound?: string; from?: string; decade?: string }> }) {
  const { sound, from, decade } = await searchParams;
  const list = from === 'events' || from === 'scenes' ? from : undefined;
  const crumb = sound ? 'Sound' : list === 'events' ? 'Events' : list === 'scenes' ? 'Subcultures' : 'All collections';
  return (
    <IpadShell back="/ipad/discover" crumb={`Discover · ${crumb}`}>
      <CollectionsOverview soundOnly={!!sound} from={list} startDecade={decade ?? null} />
    </IpadShell>
  );
}
