// SHARED — the "mailbox" between iPad, phone and wall.
// On Vercel it uses Upstash Redis when connected (Vercel → Storage); otherwise the server's memory.
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type Store = { state: Record<string, unknown>; version: number };
const g = globalThis as unknown as { __wall?: Store };
g.__wall ??= { state: { screen: 'intro' }, version: 0 };

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(command: unknown[]) {
  const res = await fetch(url!, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command), cache: 'no-store' });
  return (await res.json()).result;
}

export async function GET() {
  if (url && token) {
    const raw = await redis(['GET', 'wall']);
    return NextResponse.json(raw ? JSON.parse(raw) : { state: { screen: 'intro' }, version: 0 });
  }
  return NextResponse.json(g.__wall);
}

export async function POST(request: Request) {
  const state = await request.json();
  if (url && token) {
    const store = { state, version: Date.now() };
    await redis(['SET', 'wall', JSON.stringify(store)]);
    return NextResponse.json(store);
  }
  g.__wall = { state, version: (g.__wall?.version ?? 0) + 1 };
  return NextResponse.json(g.__wall);
}
