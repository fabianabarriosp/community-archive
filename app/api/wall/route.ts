// SHARED — the "mailbox" between iPad, phone and wall.
// Every device asks this address what the wall should show (GET) or tells it something new (POST).
// Prototype: the state lives in the laptop's memory while `npm run dev` runs.
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type Store = { state: Record<string, unknown>; version: number };
const g = globalThis as unknown as { __wall?: Store };
g.__wall ??= { state: { screen: 'overview' }, version: 0 };

export async function GET() {
  return NextResponse.json(g.__wall);
}

export async function POST(request: Request) {
  const state = await request.json();
  g.__wall = { state, version: (g.__wall?.version ?? 0) + 1 };
  return NextResponse.json(g.__wall);
}
