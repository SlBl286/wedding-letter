"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { RsvpAndWishes } from "./RsvpAndWishes";
import type { InvitationRecord } from "@/lib/db";

const HERO_SLIDES = [
  {
    src: "/images/landscapes/HAJJ8254(1) copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt giữa khu rừng xanh",
    objectPosition: "center 35%",
  },
  {
    src: "/images/landscapes/HAJJ8179(1) copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt dưới nắng",
    objectPosition: "center 28%",
  },
];

const GALLERY_PORTRAITS = [
  {
    src: "/images/portraits/HAJJ9224 copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt dưới khăn voan ren",
    caption: "Under the veil",
  },
  {
    src: "/images/portraits/HAJJ8884 copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt nắm tay dạo bước",
    caption: "Hand in hand",
  },
  {
    src: "/images/portraits/HAJJ9156(1) copy.jpg",
    alt: "Khoảnh khắc nhẫn cưới của Đỗ Thành Đạt & Thành Đạt",
    caption: "Forever begins",
  },
];

const GALLERY_LANDSCAPES = [
  {
    src: "/images/landscapes/HAJJ8254(1) copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt giữa khu rừng xanh",
    caption: "Into the woods",
  },
  {
    src: "/images/landscapes/HAJJ8179(1) copy.jpg",
    alt: "Đỗ Thành Đạt & Thành Đạt dưới nắng",
    caption: "Golden hour",
  },
];

interface WeddingPageProps {
  invitation: InvitationRecord;
}

export function WeddingPage({ invitation }: WeddingPageProps) {
  const [opened, setOpened] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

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

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);

  function nextSlide() {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  function prevSlide() {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  return (
    <div className="relative min-h-screen bg-[#2B2D1F] text-[#F3EFE4]">
      <EnvelopeIntro
        isOpen={opened}
        onOpen={() => setOpened(true)}
        salutation={invitation.salutation}
        guestName={invitation.guest_name}
      />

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

      <main id="top">
        {/* FULL-BLEED VINTAGE EDITORIAL HERO */}
        <section
          ref={heroRef}
          className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#232519] flex flex-col justify-between"
        >
          {/* Background Landscape Photo Slider */}
          <motion.div
            style={{ scale: heroImageScale }}
            className="absolute inset-0"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={HERO_SLIDES[slideIdx].src}
                src={HERO_SLIDES[slideIdx].src}
                alt={HERO_SLIDES[slideIdx].alt}
                style={{ objectPosition: HERO_SLIDES[slideIdx].objectPosition }}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover sepia-[0.16] contrast-[0.95] brightness-[0.86]"
              />
            </AnimatePresence>
          </motion.div>

          {/* Warm Olive-Dark Vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(26, 28, 18, 0.72) 0%, rgba(26, 28, 18, 0.32) 40%, rgba(26, 28, 18, 0.1) 68%, rgba(26, 28, 18, 0.75) 100%)",
            }}
          />

          {/* Subtle Vintage Film-Grain Texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />

          {/* Subtle Editorial Inner Frame */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#F3EFE4]/20 z-10" />

          {/* Top Couple Nameplate + Minimal Nav */}
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 pt-10 sm:pt-12 px-6 flex flex-col items-center text-[#F3EFE4]"
          >
            <div className="relative flex items-center justify-center">
              <span className="font-serif-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] font-normal pr-2">
                Đỗ Thành Đạt
              </span>
              <span className="font-serif-display italic text-3xl sm:text-5xl text-[#F3EFE4]/55 -mx-1 select-none leading-none">
                &amp;
              </span>
              <span className="font-serif-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] font-normal pl-2">
                Thành Đạt
              </span>
            </div>

            <nav className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F3EFE4]/80">
              <a
                href="#gallery"
                className="hover:text-[#FAF8F2] transition-colors"
              >
                Thư viện ảnh
              </a>
              <span className="h-[1px] w-3.5 bg-[#F3EFE4]/35" />
              <a
                href="#wishes"
                className="hover:text-[#FAF8F2] transition-colors"
              >
                Lời nhắn
              </a>
            </nav>
          </motion.header>

          {/* Center-Upper Flowing Handwritten Script Headline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 px-6 text-center -mt-20 sm:-mt-28 pointer-events-none"
          >
            <h1 className="font-script text-5xl sm:text-7xl md:text-[6.5rem] text-[#F3EFE4] font-normal leading-[1.05] drop-shadow-[0_4px_24px_rgba(12,14,9,0.6)]">
              Me and you. Just us two.
            </h1>
            <p className="mt-3 sm:mt-4 font-serif-display text-lg sm:text-2xl tracking-[0.28em] text-[#FAF8F2]/90">
              24 · 12 · 2026
            </p>
            <p className="mt-1.5 text-xs sm:text-sm tracking-[0.14em] text-[#F3EFE4]/75 font-light">
              Vĩnh Phúc, Việt Nam
            </p>
          </motion.div>

          {/* Bottom Centered Slider Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative z-10 pb-8 sm:pb-10 flex items-center justify-center gap-6 text-[#F3EFE4]/85"
          >
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Ảnh trước"
              className="p-1.5 hover:text-[#FAF8F2] hover:-translate-x-0.5 transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.25]" />
            </button>
            <span className="text-[11px] tracking-[0.24em] font-light tabular-nums">
              {slideIdx + 1} / {HERO_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Ảnh tiếp theo"
              className="p-1.5 hover:text-[#FAF8F2] hover:translate-x-0.5 transition-all cursor-pointer"
            >
              <ArrowRight className="h-4 w-4 stroke-[1.25]" />
            </button>
          </motion.div>
        </section>

        {/* VINTAGE EDITORIAL PHOTO GALLERY */}
        <section
          id="gallery"
          className="relative py-24 sm:py-32 px-6 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4 border-b border-[#F3EFE4]/15 pb-6"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#F3EFE4]/55 mb-2">
                Our Moments
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#F3EFE4]">
                Thư viện ảnh
              </h2>
            </div>
            <p className="text-xs tracking-[0.16em] text-[#F3EFE4]/55">
              Chạm vào ảnh để phóng to
            </p>
          </motion.div>

          {/* Portraits Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
            {/* Featured Portrait */}
            <motion.div
              className="md:col-span-6"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                onClick={() => setLightboxSrc(GALLERY_PORTRAITS[0].src)}
                className="overflow-hidden border border-[#F3EFE4]/15 bg-[#232519] aspect-[3/4] cursor-zoom-in group"
              >
                <img
                  src={GALLERY_PORTRAITS[0].src}
                  alt={GALLERY_PORTRAITS[0].alt}
                  className="h-full w-full object-cover sepia-[0.1] contrast-[0.96] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#F3EFE4]/55">
                01 — {GALLERY_PORTRAITS[0].caption}
              </p>
            </motion.div>

            {/* Stacked Editorial Pair */}
            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
              {GALLERY_PORTRAITS.slice(1).map((photo, idx) => (
                <motion.div
                  key={photo.src}
                  className={idx === 1 ? "sm:mt-16" : ""}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.85,
                    delay: (idx + 1) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    onClick={() => setLightboxSrc(photo.src)}
                    className="overflow-hidden border border-[#F3EFE4]/15 bg-[#232519] aspect-[3/4] cursor-zoom-in group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover sepia-[0.1] contrast-[0.96] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#F3EFE4]/55">
                    {String(idx + 2).padStart(2, "0")} — {photo.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Landscape Diptych Row */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            {GALLERY_LANDSCAPES.map((photo, idx) => (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  onClick={() => setLightboxSrc(photo.src)}
                  className="overflow-hidden border border-[#F3EFE4]/15 bg-[#232519] aspect-[16/10] cursor-zoom-in group"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover sepia-[0.1] contrast-[0.96] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#F3EFE4]/55">
                  {String(idx + 4).padStart(2, "0")} — {photo.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* GUESTBOOK / WISHES SECTION */}
        <RsvpAndWishes
          invitationCode={invitation.code}
          defaultName={invitation.guest_name}
          defaultSide={invitation.side}
        />
      </main>

      {/* MINIMAL VINTAGE FOOTER */}
      <footer className="border-t border-[#F3EFE4]/12 py-14 sm:py-16 px-6 text-center bg-[#1F2116]">
        <p className="font-script text-4xl sm:text-5xl font-normal text-[#F3EFE4]/90">
          Đỗ Thành Đạt &amp; Thành Đạt
        </p>
        <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#F3EFE4]/55">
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A11]/92 p-4 sm:p-8 backdrop-blur-sm cursor-zoom-out"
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
