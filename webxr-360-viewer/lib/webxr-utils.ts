export interface XRDevice {
  canPresent: boolean;
  deviceName: string;
  supportedModes: string[];
}

export function isWebXRSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  return 'xr' in navigator;
}

export async function isVRAvailable(): Promise<boolean> {
  if (!isWebXRSupported()) return false;
  try {
    const supported = await (navigator as any).xr.isSessionSupported('immersive-vr');
    return supported;
  } catch {
    return false;
  }
}

export async function getXRDevices(): Promise<XRDevice[]> {
  if (!isWebXRSupported()) return [];
  try {
    const devices = await (navigator as any).xr.getDevice();
    return [{
      canPresent: true,
      deviceName: devices.displayName || 'VR Headset',
      supportedModes: ['inline', 'immersive-vr'],
    }];
  } catch {
    return [];
  }
}

export async function requestVRSession(): Promise<XRSession | null> {
  if (!await isVRAvailable()) {
    console.warn('VR not available');
    return null;
  }
  try {
    const session = await (navigator as any).xr.requestSession('immersive-vr', {
      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
    });
    return session;
  } catch (error) {
    console.error('Failed to request VR session:', error);
    return null;
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export async function generateThumbnail(
  videoUrl: string,
  time: number = 0
): Promise<string> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = videoUrl;
    video.currentTime = time;
    video.addEventListener('loadeddata', () => {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 180;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      } else {
        reject(new Error('Could not get canvas context'));
      }
    });
    video.addEventListener('error', () => {
      reject(new Error('Failed to load video'));
    });
  });
}