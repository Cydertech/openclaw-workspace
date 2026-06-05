'use client';

import { Video } from '@/types/video';
import { formatFileSize, formatDate } from '@/lib/webxr-utils';
import { useVideoStore } from '@/lib/video-store';

interface VideoGalleryProps {
  videos: Video[];
  onSelect: (video: Video) => void;
  currentVideoId?: string;
}

export default function VideoGallery({ videos, onSelect, currentVideoId }: VideoGalleryProps) {
  const { removeVideo } = useVideoStore();

  if (videos.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center border border-cyan-500/20">
          <svg className="w-10 h-10 text-cyan-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-white mb-2">No demo videos yet</h3>
        <p className="text-slate-400 text-sm mb-6">Upload your first 360° safety demonstration video</p>
        <div className="text-xs text-slate-500">
          Supports MP4 (H.264) • Max 1GB • 360° equirectangular format
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {videos.map((video) => (
        <div
          key={video.id}
          className={`group relative rounded-xl overflow-hidden glass transition-all duration-300 hover:scale-[1.02] ${
            currentVideoId === video.id 
              ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/20' 
              : 'hover:shadow-lg hover:shadow-cyan-500/10'
          }`}
        >
          {/* Thumbnail */}
          <div 
            className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 relative cursor-pointer overflow-hidden"
            onClick={() => onSelect(video)}
          >
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentVideoId === video.id 
                  ? 'bg-cyan-500 scale-110' 
                  : 'bg-cyan-500/20 group-hover:bg-cyan-500/30 group-hover:scale-110'
              }`}>
                <svg className={`w-6 h-6 ml-0.5 ${currentVideoId === video.id ? 'text-white' : 'text-cyan-400'}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="px-4 py-2 bg-cyan-500 rounded-lg text-sm font-medium text-white">
                {currentVideoId === video.id ? 'Now Playing' : 'Play Demo'}
              </span>
            </div>

            {/* 360° Badge */}
            <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-cyan-500/90 text-xs font-bold text-white">
              360°
            </div>

            {/* Duration placeholder */}
            <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/60 text-xs text-white font-medium">
              VR Ready
            </div>

            {/* Gradient overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 
              className="font-medium text-white truncate mb-2 cursor-pointer hover:text-cyan-400 transition-colors" 
              onClick={() => onSelect(video)} 
              title={video.name}
            >
              {video.name}
            </h3>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{formatFileSize(video.size)}</span>
              <span>{formatDate(video.uploadedAt)}</span>
            </div>
          </div>

          {/* Delete button */}
          <button
            onClick={(e) => { 
              e.stopPropagation(); 
              if (confirm('Delete this demo video?')) { 
                removeVideo(video.id); 
              } 
            }}
            className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-black/50 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/80"
            aria-label="Delete video"
          >
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>

          {/* Active indicator */}
          {currentVideoId === video.id && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
          )}
        </div>
      ))}
    </div>
  );
}
