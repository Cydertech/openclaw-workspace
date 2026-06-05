import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { existsSync } from 'fs';
import path from 'path';
import { Video } from '@/types/video';

export const dynamic = 'force-dynamic';

const DATA_DIR = path.join(process.cwd(), 'data');
const VIDEOS_FILE = path.join(DATA_DIR, 'videos.json');

export async function GET() {
  try {
    if (!existsSync(VIDEOS_FILE)) {
      return NextResponse.json({ videos: [] });
    }
    const raw = readFileSync(VIDEOS_FILE, 'utf-8');
    const videos: Video[] = JSON.parse(raw);
    return NextResponse.json({ videos });
  } catch {
    return NextResponse.json({ videos: [] });
  }
}