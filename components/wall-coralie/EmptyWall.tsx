// Coralie — (W) Empty result. Nothing from this place or decade yet. Three empty frames wait for the first memory;
// the place name sinks off the bottom of the wall. Nothing here looks tappable: the wall is for looking.
export default function EmptyWall({ district, decade }: { district?: string; decade?: string }) {
  const name = district || decade || 'Eindhoven';
  return (
    <div className="wc-full wc-empty">
      <p className="wc-empty__title">Nothing here yet</p>
      <div className="wc-empty__frames" aria-hidden="true"><span /><span /><span /></div>
      <p className="wc-empty__count">0 memories{district && decade ? ` · ${decade}` : ''}</p>
      <p className="wc-empty__name" aria-hidden="true">{name}</p>
    </div>
  );
}
