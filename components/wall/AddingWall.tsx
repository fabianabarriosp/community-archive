'use client';
// Fabiana — W7 Adding a memory: the collection fades back and an empty spot waits for the new memory.
import { useFollowWall } from './useFollowWall';
import { collections, getCollection, memoriesIn } from '@/lib/memories';
import Card from '@/components/ui/Card';
import NumberBadge from '@/components/ui/NumberBadge';
import Mosaic from './Mosaic';
import WallTitle from './WallTitle';
import './wall.css';

// Where the six cards sit in the cascade (in vw, top-left corner of each card).
const SPOTS = [[4.7, 12], [19.8, 6.3], [34.9, 13], [50, 5.7], [65.1, 12.5], [78.1, 6.3]];

export default function AddingWall() {
  const state = useFollowWall(['adding'], { screen: 'adding', collectionId: collections[0]?.id });
  const collection = getCollection(state.collectionId) ?? collections[0];
  const items = memoriesIn(collection.id);
  return (
    <div className="wall-stage">
      <Mosaic opacity={0.13} />
      <div className="wall-cascade" aria-hidden="true">
        {items.slice(0, 6).map((m, i) => (
          <div key={m.id} className="wall-cascade__item" style={{ left: `${SPOTS[i][0]}vw`, top: `${SPOTS[i][1]}vw` }}>
            <Card image={m.type === 'photo' ? m.src : m.cover} caption={m.title} number={i + 1} />
          </div>
        ))}
      </div>
      <div className="wall-spot">
        <span className="wall-spot__number"><NumberBadge n={items.length + 1} xl /></span>
        <span className="wall-spot__plus">+</span>
        <p className="wall-spot__title">Your memory goes here</p>
        <p className="wall-spot__note">Someone is adding one right now…</p>
      </div>
      <WallTitle decade={collection.decade} title={collection.title} note="A librarian checks every memory before it shows" />
    </div>
  );
}
