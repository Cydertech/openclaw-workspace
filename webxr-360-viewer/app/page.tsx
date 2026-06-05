'use client';

import { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';
import VideoUpload from '@/components/VideoUpload';
import VideoGallery from '@/components/VideoGallery';
import { useVideoStore } from '@/lib/video-store';
import type { Video } from '@/types/video';

const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-900/90">
      <div className="text-center">
        <div className="w-14 h-14 border-3 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-400 text-sm font-medium">Loading 360° Experience...</p>
      </div>
    </div>
  )
});

export default function Home() {
  const { videos, currentVideo, setCurrentVideo, loadVideos } = useVideoStore();
  const [isClient, setIsClient] = useState(false);
  const [showVideoSection, setShowVideoSection] = useState(false);

  useEffect(() => {
    setIsClient(true);
    loadVideos();
  }, [loadVideos]);

  const handleSelectVideo = useCallback((video: Video) => {
    setCurrentVideo(video);
    setShowVideoSection(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setCurrentVideo]);

  const handleUploadComplete = useCallback((video: Video) => {
    setCurrentVideo(video);
    setShowVideoSection(true);
    loadVideos();
  }, [loadVideos]);

  const scrollToDemo = () => {
    setShowVideoSection(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  return (
    <main className="min-h-screen bg-[#0a0e1a] dot-bg">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-orange-500">TEK</span>
                <span className="text-blue-500">NECT</span>
                <span className="text-white ml-1">AI</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#demo" className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium">360° Demo</a>
              <a href="#features" className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium">Features</a>
              <a href="#videos" className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium">Videos</a>
              <a href="https://teknect.ai" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm py-2 px-5">
                Visit TEKNECT →
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {!showVideoSection && (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
                  <span className="text-orange-400 text-sm font-medium">AI-Powered Safety Demo</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  <span className="text-white">Forklift Safety &</span>
                  <br />
                  <span className="gradient-text">Collision Avoidance AI</span>
                </h1>
                <div className="text-2xl font-bold mb-6">
                  <span className="text-orange-500">TEK</span>
                  <span className="text-blue-500">NECT</span>
                  <span className="text-white ml-2">AI</span>
                </div>
                
                <p className="text-slate-400 text-lg mb-8 max-w-lg">
                  Experience TEKNECT's next-gen AI safety systems in immersive 360°. 
                  See real-time pedestrian detection and automatic braking in action.
                </p>

                <div className="flex flex-wrap gap-4 mb-12">
                  <button onClick={scrollToDemo} className="btn-primary flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Watch 360° Demo
                  </button>
                  <a href="https://teknect.ai" target="_blank" rel="noopener noreferrer" className="btn-outline">
                    Learn More
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="animate-fade-in-up delay-100">
                    <div className="text-3xl font-bold text-orange-400">62%</div>
                    <div className="text-slate-500 text-sm">Near-Miss Reduction</div>
                  </div>
                  <div className="animate-fade-in-up delay-200">
                    <div className="text-3xl font-bold text-orange-300">70%</div>
                    <div className="text-slate-500 text-sm">Lower Accident Rates</div>
                  </div>
                  <div className="animate-fade-in-up delay-300">
                    <div className="text-3xl font-bold text-blue-400">360°</div>
                    <div className="text-slate-500 text-sm">Blind-Spot Elimination</div>
                  </div>
                </div>
              </div>

              {/* Right: Visual */}
              <div className="relative animate-fade-in-up delay-200">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-blue-600/20 rounded-3xl blur-3xl"></div>
                <div className="relative glass rounded-2xl p-6 glow-orange">
                  <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden relative">
                    {/* Simulated forklift safety visualization */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Forklift icon */}
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center border border-cyan-500/30">
                          <svg className="w-16 h-16 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                          </svg>
                        </div>
                        {/* Detection rings */}
                        <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-pulse-ring"></div>
                        <div className="absolute inset-0 rounded-full border border-emerald-400/20 animate-pulse-ring" style={{ animationDelay: '0.5s' }}></div>
                      </div>
                    </div>
                    {/* Detection zones */}
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-emerald-400 text-xs font-medium">Pedestrian Detected</span>
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/30">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
                        <span className="text-red-400 text-xs font-medium">Auto-Brake Active</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-slate-400">AI Vision System</div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                      <span className="text-orange-400 text-sm font-medium">Live Detection</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 360° Video Player Section */}
      <section id="demo" className={`relative ${showVideoSection ? 'pt-20' : 'py-12'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!showVideoSection && (
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-3">
                <span className="gradient-text-white">360° Immersive Demo</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Upload your safety demonstration videos and experience them in full 360° VR. 
                Compatible with Meta Quest and all WebXR devices.
              </p>
            </div>
          )}

          {/* Video Player Container */}
          <div className={`relative rounded-2xl overflow-hidden ${showVideoSection ? 'h-[70vh] lg:h-[80vh]' : 'h-[50vh] lg:h-[60vh]'} gradient-border glow-orange`}>
            {isClient && currentVideo ? (
              <VideoPlayer videoUrl={currentVideo.url} title={currentVideo.name} />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                <div className="text-center px-4">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-orange-500/20 to-blue-600/20 flex items-center justify-center border border-orange-500/30">
                    <svg className="w-12 h-12 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Ready for 360° Experience</h3>
                  <p className="text-slate-400 mb-6 max-w-md mx-auto">
                    Upload a safety demonstration video or select from your library to begin
                  </p>
                  <VideoUpload onUploadComplete={handleUploadComplete} />
                </div>
              </div>
            )}

            {/* Current Video Info Overlay */}
            {currentVideo && (
              <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
                <div className="glass rounded-xl p-4 pointer-events-auto max-w-md">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
                        <span className="text-xs text-orange-400 font-medium uppercase tracking-wider">Now Playing</span>
                      </div>
                      <h4 className="font-semibold truncate text-white">{currentVideo.name}</h4>
                      <p className="text-xs text-slate-400">360° Safety Demo • TEKNECT AI</p>
                    </div>
                    <button
                      onClick={() => setCurrentVideo(null)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* VR Instructions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>Mouse drag to look around</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Click "Enter VR" for Meta Quest</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <span>Mobile: Touch and drag</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange-400 text-sm font-semibold uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
              <span className="gradient-text-white">Smart Warehouse Approach</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Advanced AI Safety Systems for modern warehouses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🛡️',
                title: 'Workforce Protection',
                desc: 'Eliminate accidents with real-time AI detection and auto slow-to-safe-stop technology.',
                color: 'cyan'
              },
              {
                icon: '📊',
                title: 'Precise Monitoring',
                desc: 'Reduce downtime and insurance costs with intelligent forklift monitoring and analytics.',
                color: 'blue'
              },
              {
                icon: '👁️',
                title: 'Vision-Based AI',
                desc: 'Faster hazard detection by differentiating humans and objects in modern warehouses.',
                color: 'emerald'
              }
            ].map((feature, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:bg-slate-800/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section id="videos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Demo Videos</h2>
              <p className="text-slate-400 text-sm">Upload and manage your safety demonstration videos</p>
            </div>
            <VideoUpload onUploadComplete={handleUploadComplete} compact />
          </div>
          
          <VideoGallery
            videos={videos}
            onSelect={handleSelectVideo}
            currentVideoId={currentVideo?.id}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-600/5"></div>
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text-white">Stop Documenting Accidents.</span>
                <br />
                <span className="text-white">Start Engineering Them Out.</span>
              </h2>
              <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                Transform your forklift operations with TEKNECT's advanced AI safety systems.
                Trusted by industry leaders across 15+ countries.
              </p>
              <a 
                href="https://teknect.ai/contacts/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                Get Started Today →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-lg font-bold">
                <span className="text-white">TEK</span>
                <span className="text-cyan-400">NECT</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              © 2024 TEKNECT. AI Forklift Safety & Collision Avoidance Systems.
            </p>
            <div className="flex items-center gap-6">
              <a href="https://teknect.ai" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                Website
              </a>
              <a href="https://teknect.ai/contacts/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
