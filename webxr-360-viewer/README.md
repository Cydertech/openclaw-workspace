# WebXR 360° Viewer

Upload and watch your 360° videos in an immersive VR experience, right in your browser.

## Features

- **360° Video Player** — renders equirectangular video on an inside of a sphere using Three.js
- **WebXR Support** — "Enter VR" button launches immersive VR mode on supported headsets
- **Video Upload** — drag & drop or click to upload MP4/WebM/MOV files (max 500MB local)
- **Video Gallery** — browse uploaded videos in a responsive grid
- **Local Storage** — video list persists via Zustand + localStorage
- **Dark Glassmorphism UI** — cinematic dark theme with blur glass panels
- **Mobile Friendly** — touch drag to look around, device orientation support

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router, TypeScript) |
| 3D Rendering | Three.js + React Three Fiber + Drei |
| VR | WebXR API (via @react-three/xr) |
| Styling | Tailwind CSS + glassmorphism |
| State | Zustand + persist middleware |
| Deploy | Vercel (one-click) |

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to vercel.com → "Import Project"
3. Select the repo → click "Deploy"
4. Done! Vercel auto-detects Next.js

> **Production note:** For Vercel deployment, update `app/api/upload/route.ts` to use `@vercel/blob` for file storage (replacing local `public/uploads`).

## Project Structure

```
webxr-360-viewer/
├── app/
│   ├── layout.tsx          # Root layout + viewport config
│   ├── page.tsx            # Main page (player + gallery)
│   ├── globals.css         # Tailwind + glassmorphism styles
│   └── api/upload/route.ts # Video upload API endpoint
├── components/
│   ├── VideoPlayer.tsx     # 360° sphere renderer (Three.js)
│   ├── VideoControls.tsx   # Play/pause, volume, fullscreen
│   ├── VideoUpload.tsx     # Drag & drop upload zone
│   ├── VideoGallery.tsx   # Video thumbnails grid
│   └── VRButton.tsx       # Enter/Exit VR button
├── lib/
│   ├── video-store.ts      # Zustand store (persisted)
│   └── webxr-utils.ts     # WebXR helpers + formatters
├── types/
│   └── video.ts            # TypeScript interfaces
├── public/uploads/         # Local dev uploads (gitignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

## How It Works

1. **Upload** a 360° video via drag & drop
2. Video is saved to `public/uploads/` (or Vercel Blob in production)
3. **Click** a video card to play - renders on inside of a 3D sphere
4. **Drag** mouse/touch to look around
5. Click **"Enter VR"** (if headset connected) for immersive mode
6. Video list is saved to `localStorage` - survives refresh

## Browser Support

| Feature | Chrome/Edge | Firefox | Safari |
|---------|-------------|---------|--------|
| 360 Video | Yes | Yes | Yes |
| WebXR (VR) | Yes (with headset) | Flag needed | Limited |
| Upload | Yes | Yes | Yes |

## License

MIT
