# Saif_Xeditz — Video Editing Portfolio

Personal video editing & motion graphics portfolio website for **Saif_Xeditz**, built with React, Vite, Tailwind CSS, and Framer Motion.

## Organized Asset Structure

```text
public/assets/
├── hero/        # Opening hero lizard banner (optional replacement)
├── videos/      # Full-resolution local MP4 / WebM project videos
├── previews/    # Short muted hover preview clips (WebM / MP4)
├── posters/     # Custom project poster thumbnails (WebP / JPG)
├── clients/     # Circular client avatars or brand logos
├── showreel/    # Full editing showreel video & poster
└── icons/       # Additional icons / brand marks
```

All site content is managed in a single file: **`src/data/portfolioData.js`**.

---

## How to Customize

### 1. Replace the Lizard Hero Banner
1. Save your new 16:9 image (`3840 × 2160` recommended) inside `public/assets/hero/hero-banner.webp`.
2. Open `src/data/portfolioData.js` and update `siteConfig.heroBanner`:
   ```js
   heroBanner: '/assets/hero/hero-banner.webp',
   ```
3. Also update the `<link rel="preload" href="...">` URL in `index.html`.

### 2. Replace Project Videos & Hover Previews
Each project supports `"local"`, `"youtube"`, `"vimeo"`, or `"demo"`.

- **Local MP4/WebM**:
  1. Place your full video in `public/assets/videos/project-01.mp4`.
  2. Place a short lightweight muted clip in `public/assets/previews/project-01.webm`.
  3. Update the entry in `src/data/portfolioData.js`:
     ```js
     {
       id: 1,
       title: 'Mobile App Motion Graphics',
       category: 'motion-graphics',
       categoryLabel: 'Motion Graphics',
       poster: '/assets/posters/project-01.webp',
       video: '/assets/videos/project-01.mp4',
       preview: '/assets/previews/project-01.webm',
       aspectRatio: '16:9',
       type: 'local',
       isDemo: false,
     }
     ```
- **YouTube / Vimeo**:
  ```js
  type: 'youtube', // or 'vimeo'
  video: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID',
  isDemo: false,
  ```

### 3. Replace Poster Images
Save compressed WebP/JPG posters inside `public/assets/posters/` (`16:9` for landscape sections, `9:16` for Reels & Shorts) and set `poster: '/assets/posters/your-file.webp'`.

### 4. Add or Remove Portfolio Projects
In `src/data/portfolioData.js`, add or remove objects inside:
- `motionGraphicsProjects` (16:9 landscape grid)
- `businessProjects` (16:9 landscape grid)
- `reelsProjects` (9:16 vertical grid)
- `gamingProjects` (16:9 landscape grid)

Give every new project a unique numeric `id`.

### 5. Update Client Profiles
The `Clients` section stays hidden automatically until at least one client has `visible: true` and a non-empty `name`.
```js
{
  id: 1,
  name: 'Client Name',
  role: 'YouTube Creator',
  avatar: '/assets/clients/client-01.webp',
  visible: true,
}
```

### 6. Change Social Media Links
Open `socialLinks` in `src/data/portfolioData.js`. Any link with an empty `url: ''` stays hidden until you add your real URL.

### 7. Update Contact Details
Edit `whatsappNumber`, `whatsappDisplay`, `whatsappBaseUrl`, `email`, and `emailUrl` inside `siteConfig`.

### 8. Replace the Featured Showreel
Update `featuredShowreel` in `src/data/portfolioData.js` with your real showreel poster and video URL (`local`, `youtube`, or `vimeo`), and set `isDemo: false`.

---

## Development & Deployment

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
```

Deploy `dist/` easily with zero backend required:
- **Vercel**: Import repository → Framework preset `Vite` → Build command `npm run build` → Output `dist`.
- **Netlify**: New site from Git → Build command `npm run build` → Publish directory `dist`.
- **GitHub Pages**: Build with `npm run build` and publish `dist/` via GitHub Actions (set `base` in `vite.config.ts` if deploying under a subpath).
