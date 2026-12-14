// SHARED — change only together with Coralie.
// Combines everyone's content file, so nobody edits the same file at the same time:
//   data/memories-sami.json     → 1950s + 1960s (Sami)
//   data/memories-coralie.json  → 1970s + 1980s (Coralie)
//   data/memories-fabiana.json  → 1990s + 2000s (Fabiana)
//   data/memories-quinn.json    → 2010s (Quinn)
// The files themselves go in public/memories/<decade>/ — see CONTENT.md.

import sami from '@/data/memories-sami.json';
import coralie from '@/data/memories-coralie.json';
import fabiana from '@/data/memories-fabiana.json';
import quinn from '@/data/memories-quinn.json';

export type MemoryType = 'photo' | 'video' | 'audio' | 'story';

export type Memory = {
  id: string;
  collectionId: string;
  type: MemoryType;
  title: string;
  decade: string;      // "1980s"
  place: string;       // district, e.g. "Centrum"
  sharedBy: string;
  story?: string;
  src?: string;        // file in /public, e.g. "/memories/punks-1.jpg" (photo, video or audio)
  cover?: string;      // image for audio / video still
  duration?: string;   // "0:20"
  subtitles?: string;  // one line shown on the wall while a video plays
};

export type Collection = {
  id: string;
  title: string;
  theme: string;       // event or subculture: "Punk", "Carnaval" …
  decade: string;
  place: string;
};

type ContentFile = { collections: Collection[]; memories: Memory[] };

const files = [sami, coralie, fabiana, quinn] as ContentFile[];

export const collections: Collection[] = files.flatMap(f => f.collections);
export const memories: Memory[] = files.flatMap(f => f.memories);

export const getCollection = (id?: string) => collections.find(c => c.id === id);
export const getMemory = (id?: string) => memories.find(m => m.id === id);
export const memoriesIn = (collectionId?: string) => memories.filter(m => m.collectionId === collectionId);
