'use client';

import { useState, useEffect } from 'react';

export default function TestPage() {
  const [log, setLog] = useState<string[]>([]);
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);

  useEffect(() => {
    const url = '/uploads/1779597611993-j87eaq.mp4'; // latest upload
    const v = document.createElement('video');
    v.src = url;
    v.controls = true;
    v.style.width = '100%';
    v.style.maxHeight = '60vh';
    v.muted = true;
    v.setAttribute('playsinline', '');
    document.getElementById('video-container')?.appendChild(v);
    setVideo(v);

    const addLog = (msg: string) => setLog((prev) => [...prev, `${new Date().toISOString().slice(11, 19)} ${msg}`]);

    v.addEventListener('loadstart', () => addLog('loadstart'));
    v.addEventListener('loadedmetadata', () => addLog(`loadedmetadata ${v.videoWidth}x${v.videoHeight} readyState=${v.readyState}`));
    v.addEventListener('loadeddata', () => addLog(`loadeddata readyState=${v.readyState}`));
    v.addEventListener('canplay', () => addLog(`canplay readyState=${v.readyState}`));
    v.addEventListener('canplaythrough', () => addLog(`canplaythrough readyState=${v.readyState}`));
    v.addEventListener('playing', () => addLog(`playing readyState=${v.readyState}`));
    v.addEventListener('waiting', () => addLog('waiting'));
    v.addEventListener('stalled', () => addLog(`stalled readyState=${v.readyState}`));
    v.addEventListener('error', () => {
      const e = v.error;
      addLog(`ERROR code=${e?.code} msg=${e?.message || 'none'}`);
    });

    v.load();
    v.play().catch((e) => addLog(`autoplay rejected: ${e.message}`));

    return () => { v.pause(); v.src = ''; v.parentNode?.removeChild(v); };
  }, []);

  return (
    <div style={{ background: '#111', color: '#fff', minHeight: '100vh', padding: 20, fontFamily: 'monospace' }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>🎬 Video Diagnostic</h1>
      <div id="video-container" style={{ background: '#000', borderRadius: 8, overflow: 'hidden', marginBottom: 16 }} />
      <h2 style={{ fontSize: 16, marginBottom: 8 }}>Events:</h2>
      <div style={{ background: '#222', padding: 12, borderRadius: 8, maxHeight: 300, overflow: 'auto' }}>
        {log.map((l, i) => (
          <div key={i} style={{ color: l.includes('ERROR') ? '#f55' : '#8f8', fontSize: 13, lineHeight: 1.6 }}>
            {l}
          </div>
        ))}
        {log.length === 0 && <div style={{ color: '#666' }}>Waiting for events...</div>}
      </div>
    </div>
  );
}