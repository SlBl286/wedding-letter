"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Music, RotateCcw, VolumeX, X } from "lucide-react";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { FamilyInfoSection } from "./FamilyInfoSection";
import { PhotoboothHero } from "./PhotoboothHero";
import { RsvpAndWishes } from "./RsvpAndWishes";
import { WeddingAlbum } from "./WeddingAlbum";
import type { InvitationRecord } from "@/lib/db";

const YOUTUBE_VIDEO_ID = "UMYhTHf4taQ";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          width?: string | number;
          height?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface WeddingPageProps {
  invitation: InvitationRecord;
}

export function WeddingPage({ invitation }: WeddingPageProps) {
  const [opened, setOpened] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    let destroyed = false;

    function initPlayer() {
      if (destroyed || !ytContainerRef.current || !window.YT?.Player) return;
      if (ytPlayerRef.current) return;

      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        width: "1",
        height: "1",
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: YOUTUBE_VIDEO_ID,
        },
        events: {
          onReady: (event) => {
            event.target.setVolume(45);
            if (pendingPlayRef.current) {
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (event.data === 1) {
              setMusicPlaying(true);
            } else if (event.data === 2) {
              setMusicPlaying(false);
            }
          },
        },
      });
    }

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
    }

    return () => {
      destroyed = true;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
    };
  }, []);

  function startMusic() {
    pendingPlayRef.current = true;
    const player = ytPlayerRef.current;
    if (!player) return;
    player.setVolume(45);
    player.playVideo();
    setMusicPlaying(true);
  }

  function toggleMusic() {
    const player = ytPlayerRef.current;
    if (!player) return;
    if (musicPlaying) {
      pendingPlayRef.current = false;
      player.pauseVideo();
      setMusicPlaying(false);
    } else {
      pendingPlayRef.current = true;
      player.setVolume(45);
      player.playVideo();
      setMusicPlaying(true);
    }
  }

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-[#4A1118] text-[#F5EFE4]">
      {/* Global Floral Burgundy Background running continuously across the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#4A1118] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/concept/background.webp')" }}
      />

      {/* Hidden YouTube Background Music Player (Golden Hour) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] -z-10 h-px w-px overflow-hidden opacity-0"
        style={{
          position: "fixed",
          left: "-9999px",
          top: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          opacity: 0,
          zIndex: -1,
          pointerEvents: "none",
        }}
      >
        <div ref={ytContainerRef} />
      </div>

      <EnvelopeIntro
        isOpen={opened}
        onOpen={() => setOpened(true)}
        onStart={startMusic}
        salutation={invitation.salutation}
        guestName={invitation.guest_name}
      />

      {/* Floating Back-to-Intro Button */}
      {opened && (
        <button
          type="button"
          onClick={() => {
            window.scrollTo(0, 0);
            setOpened(false);
          }}
          aria-label="Quay lại màn hình mở thiệp"
          title="Quay lại màn hình mở thiệp"
          className="fixed bottom-5 left-5 z-40 flex h-11 items-center gap-2 rounded-full border border-[#F5EFE4]/30 bg-[#3B1218]/85 px-4 text-[#F5EFE4] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="text-[11px] uppercase tracking-[0.18em]">
            Quay lại
          </span>
        </button>
      )}

      {/* Floating Background Music Toggle */}
      <button
        type="button"
        onClick={toggleMusic}
        aria-label={musicPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"}
        title={musicPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"}
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-[#3B1218]/85 text-[#F5EFE4] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {musicPlaying ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <Music className="h-4 w-4" />
          </motion.div>
        ) : (
          <VolumeX className="h-4 w-4 opacity-75" />
        )}
      </button>

      {/* Global Vintage Paper / Film-Grain Overlay across entire homepage */}
      <div
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-40 h-[2px] origin-left bg-[#F3EFE4]/75"
      />

      <main id="top" className="relative z-10">
        {/* EAST ASIAN PHOTOBOOTH & CONCEPT BOARD HERO */}
        <PhotoboothHero opened={opened} onPhotoClick={setLightboxSrc} />

        {/* TWO FAMILIES INFORMATION */}
        <FamilyInfoSection
          salutation={invitation.salutation}
          guestName={invitation.guest_name}
        />

        {/* EAST ASIAN BURGUNDY CONCEPT BOARD GALLERY */}
        <section
          id="gallery"
          className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10 sm:mb-12"
          >
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#F5EFE4]/60 mb-2">
              Khoảnh khắc trăm năm
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#F5EFE4]">
              Thư viện ảnh
            </h2>
            <p className="mt-2 text-xs tracking-[0.16em] text-[#F5EFE4]/55">
              Chạm vào từng ảnh trên bảng kỷ niệm để phóng to
            </p>
          </motion.div>

          {/* Editorial Magazine Album Spread */}
          <WeddingAlbum onPhotoClick={setLightboxSrc} />
        </section>

        {/* GUESTBOOK / WISHES SECTION */}
        <RsvpAndWishes
          invitationCode={invitation.code}
          defaultName={invitation.guest_name}
          defaultSide={invitation.side}
        />
      </main>

      {/* MINIMAL VINTAGE FOOTER */}
      <footer className="relative z-10 border-t border-[#F5EFE4]/12 py-14 sm:py-16 px-6 text-center bg-[#270B0F]/65">
        <p className="font-script text-3xl sm:text-5xl font-normal text-[#F5EFE4]/90 whitespace-nowrap">
          Kim Anh &amp; Thành Đạt
        </p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#F5EFE4]/55">
          24 · 12 · 2026 — Vĩnh Phúc, Việt Nam
        </p>
      </footer>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSrc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#23090D]/92 p-4 sm:p-8 backdrop-blur-sm cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Đóng ảnh"
              className="absolute top-6 right-6 text-[#F3EFE4]/80 hover:text-[#FAF8F2] transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              src={lightboxSrc}
              alt="Wedding photo preview"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[90vh] max-w-full object-contain border border-[#F3EFE4]/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
