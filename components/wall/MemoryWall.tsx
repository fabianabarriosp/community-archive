'use client';
// Fabiana — W6 One memory large (photo; video and music show their cover until play is pressed on the iPad).
import { getCollection, getMemory, memories, memoriesIn } from '@/lib/memories';
import NumberBadge from '@/components/ui/NumberBadge';
import Decade from '@/components/ui/Decade';
import Mosaic from './Mosaic';
import { useFollowWall } from './useFollowWall';
import './wall.css';

export default function MemoryWall() {
  const state = useFollowWall(['memory'], { screen: 'memory', memoryId: memories[0]?.id });
  const memory = getMemory(state.memoryId) ?? memories[0];
  if (!memory) return <div className="wall-stage" />;
  const collection = getCollection(memory.collectionId);
  const items = memoriesIn(memory.collectionId);
  const n = items.findIndex(m => m.id === memory.id) + 1;
  const image = memory.type === 'photo' ? memory.src : memory.cover;
  return (
    <div className="wall-stage">
      <Mosaic opacity={0.06} />
      <div className="wall-memory" key={memory.id}>
        {memory.type === 'story'
          ? <blockquote className="wall-memory__quote">“{memory.story}”</blockquote>
          : <div className={`wall-memory__image${memory.type === 'audio' ? ' wall-memory__image--square' : ''}`} style={image ? { backgroundImage: `url(${image})` } : undefined}>
              {(memory.type === 'video' || memory.type === 'audio') && <span className="wall-memory__play">▶ Press play on the iPad</span>}
            </div>}
        <span className="wall-memory__number"><NumberBadge n={n} xl /></span>
        <div className="wall-memory__text">
          <p className="wall-title__note">Memory {n} of {items.length} · {collection?.title}</p>
          <Decade decade={memory.decade} size="4.5vw" color="var(--lime)" />
          <h1>{memory.title}</h1>
          <p className="wall-memory__meta">{memory.type} · {memory.place}{memory.sharedBy ? ` · shared by ${memory.sharedBy}` : ''}</p>
          {memory.story && memory.type !== 'story' && <p className="wall-memory__story">“{memory.story}”</p>}
        </div>
      </div>
    </div>
  );
}
