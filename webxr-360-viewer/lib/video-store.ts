'use client';

import { create } from 'zustand';
import { Video, VideoStore } from '@/types/video';

async function fetchServerVideos(): Promise<Video[]> {
  try {
    const res = await fetch('/api/videos');
    if (!res.ok) return [];
    const data = await res.json();
    return data.videos || [];
  } catch {
    return [];
  }
}

export const useVideoStore = create<VideoStore>()((set, get) => ({
  videos: [],
  currentVideo: null,

  addVideo: (video: Video) => {
    set((state) => ({
      videos: [video, ...state.videos],
    }));
  },

  removeVideo: async (id: string) => {
    try {
      await fetch(`/api/videos/delete?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {}
    set((state) => ({
      videos: state.videos.filter((v) => v.id !== id),
      currentVideo: state.currentVideo?.id === id ? null : state.currentVideo,
    }));
  },

  setCurrentVideo: (video: Video | null) => {
    set({ currentVideo: video });
  },

  loadVideos: async () => {
    const serverVideos = await fetchServerVideos();
    set({ videos: serverVideos });
  },
}));