export interface Video {
  id: string;
  name: string;
  size: number;
  url: string;
  uploadedAt: string;
}

export interface VideoStore {
  videos: Video[];
  currentVideo: Video | null;
  addVideo: (video: Video) => void;
  removeVideo: (id: string) => void;
  setCurrentVideo: (video: Video | null) => void;
  loadVideos: () => Promise<void> | void;
}