'use client';
// Fabiana — W5 Collection deck: the chosen memories fly forward as a numbered stack; the archive fades back.
// Follows page 1 / page 2 from the iPad.
import { useWallState } from '@/lib/wall-state';
import { collections, getCollection, memoriesIn } from '@/lib/memories';
import Card from '@/components/ui/Card';
import Mosaic from './Mosaic';
import WallTitle from './WallTitle';
import { useFollowWall } from './useFollowWall';
import './wall.css';

const SPOTS = [[4.7, 9], [19.8, 4.2], [34.9, 10], [50, 3.6], [65.1, 9.4], [78.1, 4.2]];

export default function CollectionWall() {
  const state = useFollowWall(['collection'], { screen: 'collection', collectionId: collections[0]?.id, page: 1 });
  const collection = getCollection(state.collectionId) ?? collections[0];
  if (!collection) return <div className="wall-stage" />;
  const items = memoriesIn(collection.id);
  const page = Math.max(1, state.page ?? 1);
  const shown = items.slice((page - 1) * 6, page * 6);
  const pages = Math.max(1, Math.ceil(items.length / 6));
  return (
    <div className="wall-stage">
      <Mosaic opacity={0.13} />
      <div className="wall-deck" key={collection.id + page}>
        {shown.map((m, i) => (
          <div key={m.id} className="wall-deck__item" style={{ left: `${SPOTS[i][0]}vw`, top: `${SPOTS[i][1]}vw`, animationDelay: `${i * 120}ms` }}>
            <Card image={m.type === 'photo' ? m.src : m.cover} caption={m.title} number={(page - 1) * 6 + i + 1} />
          </div>
        ))}
      </div>
      <WallTitle decade={collection.decade} title={collection.title} note={`${items.length} memories · tap a number on the iPad`} />
      <p className="wall-pages">{pages > 1 ? `Page ${page} of ${pages}` : ''}</p>
    </div>
  );
}
