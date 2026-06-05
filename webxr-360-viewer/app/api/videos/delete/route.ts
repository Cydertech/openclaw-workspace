import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile, unlink } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { Video } from '@/types/video';

export const dynamic = 'force-dynamic';

const DATA_DIR = path.join(process.cwd(), 'data');
const VIDEOS_FILE = path.join(DATA_DIR, 'videos.json');

async function readVideos(): Promise<Video[]> {
  try {
    const raw = await readFile(VIDEOS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveVideos(videos: Video[]) {
  await writeFile(VIDEOS_FILE, JSON.stringify(videos, null, 2), 'utf-8');
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    // Remove from metadata
    const videos = await readVideos();
    const filtered = videos.filter((v) => v.id !== id);
    await saveVideos(filtered);

    // Remove file from uploads
    const filepath = path.join(process.cwd(), 'public', 'uploads', id);
    if (existsSync(filepath)) {
      await unlink(filepath);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}