// Coralie — (W) Empty result. Nothing from this place or decade yet: three empty frames wait for the first memory.
// No text on the wall (user test 2) — the iPad says what is missing.
export default function EmptyWall(_: { district?: string; decade?: string }) {
  return (
    <div className="wc-full wc-empty">
      <div className="wc-empty__frames" aria-hidden="true"><span /><span /><span /></div>
    </div>
  );
}
