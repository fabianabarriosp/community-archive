'use client';
// SHARED — the round back arrow in the iPad header.
// Goes back to the screen you came from (like a browser back), so opening a collection
// and pressing back returns to the map or the list — not to the start screen.
// `fallback` is used when there is no previous screen (e.g. the page was opened directly).
import { useRouter } from 'next/navigation';

const Arrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>;

export default function BackButton({ fallback, className }: { fallback: string; className?: string }) {
  const router = useRouter();
  return (
    <a href={fallback} className={className} aria-label="Back"
      onClick={e => {
        e.preventDefault();
        if (window.history.length > 1) router.back(); else router.push(fallback);
      }}>
      <Arrow />
    </a>
  );
}
