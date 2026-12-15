// Coralie — where every collection sits on the map, plus small helpers for the map, the year picker and the overview.
// Works for both content files: collections without an exact spot get a spot in their district.

import { collections, memories, memoriesIn, type Collection, type Memory } from '@/lib/memories';
import { GEO, project } from './geo';

/** Exact spots (longitude, latitude). Add one when a collection gets a real address. */
const SPOTS: Record<string, [number, number]> = {
  'carnaval-at-home': [5.462, 51.4185],
  'playing-on-the-steps': [5.4545, 51.4195],
  'carnaval-parade': [5.4885, 51.4295],
  'the-city-centre': [5.4772, 51.4374],
  // Coralie · 1970s + 1980s
  'carnaval-1970s': [5.4785, 51.4381],   // Markt
  'carnaval-1980s': [5.4826, 51.4353],   // Stratumseind
  'everyday-1970s': [5.4762, 51.4400],   // 18 Septemberplein
  'everyday-1980s': [5.4760, 51.4540],   // Woensel fair
  'football-1970s': [5.4662, 51.4428],   // Philips Stadion
  'football-1980s': [5.4705, 51.4402],
  'philips-1970s': [5.4440, 51.4432],    // Evoluon
  'philips-1980s': [5.4570, 51.4478],    // Strijp-S
  'punk-1970s': [5.4868, 51.4392],
  'students-1970s': [5.4885, 51.4478],   // TH campus
  'students-1980s': [5.4625, 51.4605],
  // Quinn · 2010s
  'carnaval-2010s': [5.4752, 51.4396],   // Lichttoren / 18 Septemberplein
  'football-2010s': [5.4680, 51.4440],   // Philips Stadion
  'philips-2010s': [5.4585, 51.4492],    // Klokgebouw
  'punk-2010s': [5.4545, 51.4462],       // Strijp-S
  'students-2010s': [5.4905, 51.4497],   // TU/e
  // Fabiana's collections
  'punks-at-the-pub': [5.4838, 51.4362],
  'gabber-raves': [5.4672, 51.4418],
  'match-day': [5.4955, 51.4265],
  'intro-week': [5.469, 51.4545],
};

export const DECADES = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s'] as const;
export const DISTRICTS = GEO.dist.map(d => d.n);

/** A small, stable nudge so collections in the same district don't sit on top of each other. */
function nudge(id: string): [number, number] {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return [((h & 255) / 255 - 0.5) * 40, (((h >> 8) & 255) / 255 - 0.5) * 30];
}

/** Position of a collection in the 1000 × 700 map space. */
export function pointOf(c: Collection): [number, number] {
  const spot = SPOTS[c.id];
  if (spot) return project(spot[0], spot[1]);
  const district = GEO.dist.find(d => d.n === c.place) ?? GEO.dist[0];
  const [dx, dy] = nudge(c.id);
  return [district.c[0] + dx, district.c[1] + dy];
}

/** The picture that represents a memory (photo itself, or the cover of a song / video). */
export const pictureOf = (m: Memory) => (m.type === 'photo' ? m.src : m.cover);

/** The picture that represents a collection. */
export function coverOf(c: Collection): string | undefined {
  for (const m of memoriesIn(c.id)) { const p = pictureOf(m); if (p) return p; }
  return undefined;
}

/** Collections that have at least one memory (empty ones would show as grey boxes with "0 memories"). */
export const visibleCollections = () => collections.filter(c => memoriesIn(c.id).length > 0);

export const hasSound = (c: Collection) => memoriesIn(c.id).some(m => m.type === 'audio');
export const countIn = (decade: string) => memories.filter(m => m.decade === decade).length;
export const themes = () => Array.from(new Set(visibleCollections().map(c => c.theme)));

/** "Show memories from": Map = everything, Events = things that happen once a year, Scenes = subcultures. */
export const EVENT_THEMES = ['Carnaval', 'Football', 'Philips', 'GLOW'];
export const SCENE_THEMES = ['Punk', 'Gabber', 'Students'];
