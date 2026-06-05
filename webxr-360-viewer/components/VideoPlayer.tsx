'use client';

import { useRef, useEffect, useState, useCallback, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Html } from '@react-three/drei';
import { XR, XROrigin, createXRStore, useXR } from '@react-three/xr';
import * as THREE from 'three';
import VideoControls from './VideoControls';

interface VideoPlayerProps {
  videoUrl: string;
  title?: string;
}

/**
 * 360 video sphere — follows the proven PlayCanvas / Mozilla VR pattern.
 * - Video element is placed in DOM (required for mobile GPU upload)
 * - Texture is created on 'canplay'
 * - Sphere material uses BackSide (camera is inside sphere)
 * - Mouse drag rotates view on desktop; VR headset handles rotation in VR
 */
function VideoSphere({ videoUrl }: { videoUrl: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textureRef = useRef<THREE.VideoTexture | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errMsg, setErrMsg] = useState('');
  const session = useXR((s) => s.session);
  const isInVR = session != null;

  // Desktop: mouse/touch drag to look around
  const rot = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isInVR) return;
    const onMD = (e: MouseEvent) => { dragging.current = true; last.current = { x: e.clientX, y: e.clientY }; };
    const onMU = () => { dragging.current = false; };
    const onMM = (e: MouseEvent) => {
      if (!dragging.current) return;
      rot.current.y += (e.clientX - last.current.x) * 0.005;
      rot.current.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rot.current.x + (e.clientY - last.current.y) * 0.005));
      last.current = { x: e.clientX, y: e.clientY };
    };
    const onTS = (e: TouchEvent) => {
      if (e.touches.length === 1) { dragging.current = true; last.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
    };
    const onTE = () => { dragging.current = false; };
    const onTM = (e: TouchEvent) => {
      if (!dragging.current || e.touches.length !== 1) return;
      rot.current.y += (e.touches[0].clientX - last.current.x) * 0.005;
      rot.current.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, rot.current.x + (e.touches[0].clientY - last.current.y) * 0.005));
      last.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    window.addEventListener('mousedown', onMD); window.addEventListener('mouseup', onMU); window.addEventListener('mousemove', onMM);
    window.addEventListener('touchstart', onTS); window.addEventListener('touchend', onTE); window.addEventListener('touchmove', onTM);
    return () => {
      window.removeEventListener('mousedown', onMD); window.removeEventListener('mouseup', onMU); window.removeEventListener('mousemove', onMM);
      window.removeEventListener('touchstart', onTS); window.removeEventListener('touchend', onTE); window.removeEventListener('touchmove', onTM);
    };
  }, [isInVR]);

  useFrame(() => {
    if (meshRef.current && !isInVR) {
      meshRef.current.rotation.x = -rot.current.x;
      meshRef.current.rotation.y = -rot.current.y;
    }
    if (textureRef.current) {
      textureRef.current.needsUpdate = true;
    }
  });

  // Create video + texture
  useEffect(() => {
    let alive = true;

    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = videoUrl;
    video.loop = true;
    video.playsInline = true;
    video.muted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    // Must be in DOM for mobile/Quest texture upload
    video.style.position = 'fixed';
    video.style.bottom = '0';
    video.style.left = '0';
    video.style.width = '320px';
    video.style.height = '180px';
    video.style.zIndex = '-1';
    video.style.opacity = '0.01';
    document.body.appendChild(video);

    const onCanPlay = () => {
      if (!alive) return;
      console.log('[360] canplay — creating VideoTexture');
      const tex = new THREE.VideoTexture(video);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      textureRef.current = tex;

      if (meshRef.current) {
        const mat = meshRef.current.material as THREE.MeshBasicMaterial;
        mat.map = tex;
        mat.needsUpdate = true;
      }
      setStatus('ready');
      video.play().catch((e) => console.warn('[360] play rejected:', e.message));
    };

    const onPlaying = () => console.log('[360] playing');
    const onError = () => {
      if (!alive) return;
      const ve = video.error;
      setErrMsg(`Video error (code=${ve?.code}). Is it H.264 MP4?`);
      setStatus('error');
      console.error('[360] video error:', ve);
    };

    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('error', onError);
    video.load();

    return () => {
      alive = false;
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('error', onError);
      video.pause();
      video.src = '';
      video.load();
      if (video.parentNode) video.parentNode.removeChild(video);
      textureRef.current?.dispose();
      textureRef.current = null;
    };
  }, [videoUrl]);

  return (
    <mesh ref={meshRef} rotation={[0, Math.PI, 0]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial
        color="white"
        side={THREE.BackSide}
        toneMapped={false}
      />
      {status === 'loading' && (
        <Html center>
          <div style={{ color: '#f26522', fontSize: 18, fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
            Loading 360° Demo...
          </div>
        </Html>
      )}
      {status === 'error' && (
        <Html center>
          <div style={{ color: '#ef4444', fontSize: 15, fontFamily: 'Inter, sans-serif', maxWidth: 400, textAlign: 'center', padding: 20 }}>
            {errMsg}
          </div>
        </Html>
      )}
    </mesh>
  );
}

function Scene({ videoUrl }: { videoUrl: string }) {
  return (
    <>
      <PerspectiveCamera makeDefault fov={90} position={[0, 0, 0.1]} near={0.1} far={2000} />
      <XROrigin position={[0, 0, 0]} />
      <ambientLight intensity={0.5} />
      <VideoSphere videoUrl={videoUrl} />
    </>
  );
}

export default function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  const [isInVR, setIsInVR] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [showControls, setShowControls] = useState(true);

  const xrStore = useMemo(() => createXRStore(), []);

  useEffect(() => {
    const unsub = xrStore.subscribe((s) => setIsInVR(s.session != null));
    return unsub;
  }, [xrStore]);

  const togglePlayPause = useCallback(() => {
    const v = document.querySelector('video') as HTMLVideoElement | null;
    if (!v) return;
    v.paused ? v.play().catch(() => {}) : v.pause();
    setIsPlaying(!v.paused);
  }, []);

  const toggleMute = useCallback(() => {
    const v = document.querySelector('video') as HTMLVideoElement | null;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const onVolumeChange = useCallback((v: number) => {
    const vid = document.querySelector('video') as HTMLVideoElement | null;
    if (vid) { vid.volume = v; }
    setVolume(v);
    if (v > 0 && isMuted) { setIsMuted(false); if (vid) vid.muted = false; }
  }, [isMuted]);

  return (
    <div className="w-full h-full relative bg-black">
      <div className="absolute inset-0">
        <Canvas
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
          style={{ background: '#000' }}
          camera={{ fov: 90, position: [0, 0, 0.1], near: 0.1, far: 2000 }}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            <XR store={xrStore}>
              <Scene videoUrl={videoUrl} />
            </XR>
          </Suspense>
        </Canvas>
      </div>

      {/* VR toggle */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() =>
            isInVR
              ? xrStore.getState().session?.end?.()
              : xrStore.enterVR()
          }
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all ${
            isInVR 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-gradient-to-r from-orange-500 to-blue-600 hover:from-orange-400 hover:to-blue-500 text-white shadow-lg shadow-orange-500/25'
          }`}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
          </svg>
          <span>{isInVR ? 'Exit VR' : 'Enter VR'}</span>
        </button>
      </div>

      {title && !isInVR && (
        <div className="absolute top-4 left-4 z-10 glass rounded-lg px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
            <p className="text-sm font-medium text-white truncate max-w-[200px]">{title}</p>
          </div>
        </div>
      )}

      {!isInVR && (
        <VideoControls
          isPlaying={isPlaying}
          volume={volume}
          isMuted={isMuted}
          onPlayPause={togglePlayPause}
          onVolumeChange={onVolumeChange}
          onMuteToggle={toggleMute}
          show={showControls}
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        />
      )}
    </div>
  );
}
