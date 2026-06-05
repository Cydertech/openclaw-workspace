'use client';

import { useState, useCallback, useRef } from 'react';
import { useVideoStore } from '@/lib/video-store';

interface VideoUploadProps {
  onUploadComplete: (video: any) => void;
  compact?: boolean;
}

export default function VideoUpload({ onUploadComplete, compact = false }: VideoUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addVideo } = useVideoStore();

  const handleUpload = useCallback(async (file: File) => {
    setError(null);
    setIsUploading(true);
    setProgress(0);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 8, 85));
      }, 300);
      
      const response = await fetch('/api/upload', { method: 'POST', body: formData });
      clearInterval(progressInterval);
      setProgress(100);
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }
      
      const video = await response.json();
      addVideo(video);
      onUploadComplete(video);
    } catch (err: any) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setTimeout(() => setIsUploading(false), 500);
      setProgress(0);
    }
  }, [addVideo, onUploadComplete]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      handleUpload(file);
    } else {
      setError('Please upload a video file (MP4, WebM, or MOV)');
    }
  }, [handleUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => { 
    e.preventDefault(); 
    setIsDragging(true); 
  }, []);
  
  const handleDragLeave = useCallback((e: React.DragEvent) => { 
    e.preventDefault(); 
    setIsDragging(false); 
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  }, [handleUpload]);

  if (compact) {
    return (
      <div>
        <input 
          ref={inputRef} 
          type="file" 
          accept="video/mp4,video/webm,video/quicktime" 
          onChange={handleFileSelect} 
          className="hidden" 
        />
        <button
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 rounded-lg transition-all text-sm font-medium text-white shadow-lg shadow-cyan-500/20"
        >
          {isUploading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Uploading {progress}%</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Upload Video</span>
            </>
          )}
        </button>
        {error && (
          <div className="mt-2 p-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
            {error}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer ${
          isDragging 
            ? 'border-cyan-400 bg-cyan-500/10 scale-[1.02]' 
            : 'border-slate-600 hover:border-cyan-500/50 bg-slate-800/30 hover:bg-slate-800/50'
        } ${isUploading ? 'pointer-events-none' : ''}`}
        onClick={() => !isUploading && inputRef.current?.click()}
      >
        <input 
          ref={inputRef} 
          type="file" 
          accept="video/mp4,video/webm,video/quicktime" 
          onChange={handleFileSelect} 
          className="hidden" 
        />
        
        {isUploading ? (
          <div className="py-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center border border-cyan-500/30">
              <svg className="w-8 h-8 animate-spin text-cyan-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
            <p className="text-white font-medium mb-3">Uploading 360° Video...</p>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden max-w-xs mx-auto">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            <p className="text-slate-400 text-sm mt-2">{progress}% complete</p>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center border border-cyan-500/20">
              <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-white font-medium mb-1">
              {isDragging ? 'Drop your 360° video here' : 'Drag & drop your demo video'}
            </p>
            <p className="text-slate-400 text-sm mb-4">or click to browse files</p>
            <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                MP4 (H.264)
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Max 1GB
              </span>
            </div>
          </>
        )}
      </div>
      
      {error && (
        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
