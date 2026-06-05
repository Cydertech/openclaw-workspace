'use client';

import { useState, useEffect } from 'react';
import { isVRAvailable as checkVRAvailability } from '@/lib/webxr-utils';

export default function VRButton() {
  const [vrSupported, setVrSupported] = useState(false);
  const [isInVR, setIsInVR] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkVRAvailability().then(setVrSupported);
  }, []);

  const enterVR = async () => {
    setIsLoading(true);
    try {
      const session = await (navigator as any).xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor'],
      });
      if (session) {
        setIsInVR(true);
        session.addEventListener('end', () => { setIsInVR(false); });
      }
    } catch (error) {
      console.error('Failed to enter VR:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!vrSupported) return null;

  return (
    <button
      onClick={enterVR}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
        isInVR ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-accent-purple hover:bg-accent-purple/80 text-white'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      </svg>
      <span>{isLoading ? 'Connecting...' : isInVR ? 'Exit VR' : 'Enter VR'}</span>
    </button>
  );
}