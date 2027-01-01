import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import IntroSection from './components/IntroSection';
import FeaturedEditSection from './components/FeaturedEditSection';
import VideoGallerySection from './components/VideoGallerySection';
import ClientsSection from './components/ClientsSection';
import AboutMeSection from './components/AboutMeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VideoLightbox from './components/VideoLightbox';
import {
  allVideos,
  featuredEdit,
  moreVideos,
  type YouTubeVideoItem,
} from './data/portfolioData';
import { fetchYouTubeTitle } from './utils/youtubeApi';

export default function App() {
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);
  const [resolvedTitles, setResolvedTitles] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    allVideos.forEach((v) => {
      initial[v.youtubeId] = v.title || v.fallbackLabel;
    });
    return initial;
  });

  // Gently keep titles synced with YouTube oEmbed (falls back cleanly to pre-fetched titles)
  useEffect(() => {
    let cancelled = false;
    allVideos.forEach((video) => {
      fetchYouTubeTitle(video.youtubeId).then((liveTitle) => {
        if (!cancelled && liveTitle) {
          setResolvedTitles((prev) =>
            prev[video.youtubeId] === liveTitle
              ? prev
              : { ...prev, [video.youtubeId]: liveTitle }
          );
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const featuredTitle =
    resolvedTitles[featuredEdit.youtubeId] || featuredEdit.title || featuredEdit.fallbackLabel;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#0A0A23] text-white">
        {/* Sticky Navigation Bar */}
        <Navbar />

        <main className="w-full">
          {/* Opening 6-Layer Cinematic Lizard Banner + Pencil-Written PORTFOLIO */}
          <HeroBanner />

          {/* Visionary Video Editor Introduction & View Projects CTA */}
          <IntroSection />

          {/* VIDEO 01 — Featured Best Edit (muted autoplay on scroll, largest player) */}
          <FeaturedEditSection
            video={featuredEdit}
            title={featuredTitle}
            forcePause={Boolean(activeVideo)}
          />

          {/* VIDEOS 02–07 — More Of My Work (3×2 desktop grid, exact priority order) */}
          <VideoGallerySection
            videos={moreVideos}
            resolvedTitles={resolvedTitles}
            onSelectVideo={setActiveVideo}
          />

          {/* Editable Clients Section (auto-hidden while unfilled) */}
          <ClientsSection />

          {/* About Me Section (experience counter, skill tags, Instagram CTA) */}
          <AboutMeSection />

          {/* WhatsApp Contact Form & Connect With Me Social Icons */}
          <ContactSection />
        </main>

        {/* Copyright Footer */}
        <Footer />

        {/* Embedded YouTube Lightbox Player (loads only on click) */}
        <VideoLightbox
          video={activeVideo}
          playlist={allVideos}
          resolvedTitles={resolvedTitles}
          onClose={() => setActiveVideo(null)}
          onSelectVideo={setActiveVideo}
        />
      </div>
    </MotionConfig>
  );
}
