'use client';
// Fabiana — W6 One memory large. User test 2: no text on the wall, the photo fills the centre. (photo; video and music show their cover until play is pressed on the iPad).
import { getMemory, memories } from '@/lib/memories';
import Mosaic from './Mosaic';
import { useFollowWall } from './useFollowWall';
import './wall.css';

export default function MemoryWall() {
  const state = useFollowWall(['memory'], { screen: 'memory', memoryId: memories[0]?.id });
  const memory = getMemory(state.memoryId) ?? memories[0];
  if (!memory) return <div className="wall-stage" />;
  const image = memory.type === 'photo' ? memory.src : memory.cover;
  return (
    <div className="wall-stage">
      <Mosaic opacity={0.06} />
      <div className="wall-memory" key={memory.id}>
        {memory.type === 'story'
          ? <blockquote className="wall-memory__quote">“{memory.story}”</blockquote>
          : <div className={`wall-memory__image${memory.type === 'audio' ? ' wall-memory__image--square' : ''}`} style={image ? { backgroundImage: `url(${image})` } : undefined}>
              {(memory.type === 'video' || memory.type === 'audio') && <span className="wall-memory__play" aria-label="Press play on the iPad">▶</span>}
            </div>}
      </div>
    </div>
  );
}
