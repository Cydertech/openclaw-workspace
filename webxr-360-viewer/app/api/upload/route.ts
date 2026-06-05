import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir, readFile, access } from 'fs/promises';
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
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  await writeFile(VIDEOS_FILE, JSON.stringify(videos, null, 2), 'utf-8');
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Allowed: MP4, WebM, MOV' },
        { status: 400 }
      );
    }

    const maxSize = 1024 * 1024 * 1024; // 1GB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size: 1GB' },
        { status: 400 }
      );
    }

    const ext = file.name.split('.').pop();
    const timestamp = Date.now();
    const filename = `${timestamp}-${Math.random().toString(36).substring(7)}.${ext}`;

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filepath = path.join(uploadsDir, filename);
    await writeFile(filepath, buffer);

    const videoData: Video = {
      id: filename,
      name: file.name,
      size: file.size,
      url: `/uploads/${filename}`,
      uploadedAt: new Date().toISOString(),
    };

    // Save metadata to server-side JSON
    const videos = await readVideos();
    // Remove duplicate by filename if re-uploaded
    const filtered = videos.filter((v) => v.id !== videoData.id);
    filtered.unshift(videoData);
    await saveVideos(filtered);

    return NextResponse.json(videoData);
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
