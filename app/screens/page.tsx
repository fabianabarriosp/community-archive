// SHARED — team index of all screens (was the home page). URL: /screens
import Link from 'next/link';
import Heading from '@/components/ui/Heading';

const groups: { title: string; who: string; links: [string, string][] }[] = [
  { title: 'Start', who: 'everyone', links: [['/', 'Start page · EINDHOVEN'], ['/present', 'Presentation mode · iPad + wall']] },
  { title: 'iPad', who: 'Coralie', links: [
    ['/ipad', '(P) Intro - Touch to start'], ['/ipad/discover', '(P) Discover map + Timeline'], ['/ipad/discover?list=closed', '(P) Discover · list closed'],
    ['/ipad/years', '(P) Year Picker'], ['/ipad/empty?place=Woensel-Noord', '(P) Empty Result'], ['/ipad/still-there', '(P) Are you still there?'],
    ['/ipad/collections', '(P) Collections overview'], ['/ipad/sound?c=carnaval-at-home', '(P) Collection with sound'],
  ] },
  { title: 'iPad', who: 'Fabiana', links: [
    ['/ipad/how', 'How it works'], ['/ipad/collection?c=glow-2000s', 'I7 · Collection p1'], ['/ipad/collection?c=glow-2000s&p=2', 'I7 · Collection p2'],
    ['/ipad/memory?m=glow-01', 'I8 · Memory: photo'], ['/ipad/memory?m=glow-07', 'I8 · Memory: video'], ['/ipad/memory?m=punks-2', 'I8 · Memory: music'],
    ['/ipad/add?c=carnaval-1990s', 'I9 · Add your memory'], ['/ipad/desk?c=carnaval-1990s', 'I10 · Library desk'],
  ] },
  { title: 'Wall', who: 'Coralie + Fabiana', links: [['/wall/overview', '(W) Overview · LIVE, open this on the projector'], ['/wall/preview', '(W) Preview'], ['/wall/sound', '(W) Sound playing'], ['/wall/empty', '(W) Empty result'], ['/wall/intro?test', 'W1 · Intro EINDHOVEN'], ['/wall/collection?test', 'W5 · Collection deck'], ['/wall/memory?test', 'W6 · One memory'], ['/wall/video?test', 'W6 · Video playing'], ['/wall/adding?test', 'W7 · Adding a memory']] },
  { title: 'Phone', who: 'Fabiana', links: [
    ['/phone/upload?c=carnaval-1990s', 'P1 · Upload form'], ['/phone/upload/thanks?c=carnaval-1990s', 'P1 · Thank you'],
    ['/phone/removal?m=glow-01', 'P2 · Removal request'], ['/phone/removal/sent', 'P2 · Request sent'],
    ['/phone/saved', 'P3 · Saved collections'], ['/phone/saved/done?c=glow-2000s', 'P3 · Saved'],
  ] },
];

export default function Screens() {
  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px', display: 'grid', gap: 32 }}>
      <Heading kicker="Royal Library · prototype" title="Memories of Eindhoven" sub="All screens. Open a wall screen in a second window to see the phone and iPad talk to it." />
      {groups.map(g => (
        <section key={g.title + g.who}>
          <p className="ui-heading__kicker">{g.title} · {g.who}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {g.links.length ? g.links.map(([href, label]) => <Link key={href} href={href} className="ui-tag">{label}</Link>) : <span className="ui-card__meta">No screens yet</span>}
          </div>
        </section>
      ))}
    </main>
  );
}
