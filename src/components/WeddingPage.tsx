"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Music, VolumeX, X } from "lucide-react";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { RsvpAndWishes } from "./RsvpAndWishes";
import type { InvitationRecord } from "@/lib/db";

const GALLERY_PORTRAITS = [
  {
    src: "/images/portraits/HAJJ9224 copy.jpg",
    alt: "Kim Anh & Thành Đạt dưới khăn voan ren",
    caption: "Duyên lành",
  },
  {
    src: "/images/portraits/HAJJ8884 copy.jpg",
    alt: "Kim Anh & Thành Đạt nắm tay dạo bước",
    caption: "Tay trong tay",
  },
  {
    src: "/images/portraits/HAJJ9156(1) copy.jpg",
    alt: "Khoảnh khắc nhẫn cưới của Kim Anh & Thành Đạt",
    caption: "Đính ước",
  },
];

const GALLERY_LANDSCAPES = [
  {
    src: "/images/landscapes/HAJJ8254(1) copy.jpg",
    alt: "Kim Anh & Thành Đạt giữa khu rừng xanh",
    caption: "Bình yên",
  },
  {
    src: "/images/landscapes/HAJJ8179(1) copy.jpg",
    alt: "Kim Anh tựa vai Thành Đạt dưới nắng",
    caption: "Nắng ấm",
  },
];

interface WeddingPageProps {
  invitation: InvitationRecord;
}

export function WeddingPage({ invitation }: WeddingPageProps) {
  const [opened, setOpened] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function startMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => setMusicPlaying(false));
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      audio.volume = 0.45;
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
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
    <div className="relative min-h-screen bg-[#3B1218] text-[#F5EFE4]">
      <audio ref={audioRef} src="/audio/wedding.mp3" loop preload="auto" />

      <EnvelopeIntro
        isOpen={opened}
        onOpen={() => setOpened(true)}
        onStart={startMusic}
        salutation={invitation.salutation}
        guestName={invitation.guest_name}
      />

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

      <main id="top">
        {/* OPENED BURGUNDY ENVELOPE HERO (shown right after intro) */}
        <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#EAE3D2] text-[#4C1720] flex flex-col justify-between py-8 sm:py-10 px-6">
          {/* Top Minimal Nav */}
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center gap-6 sm:gap-8 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#4C1720]/80"
          >
            <a href="#top" className="hover:text-[#4C1720] transition-colors">
              Trang chủ
            </a>
            <a
              href="#gallery"
              className="hover:text-[#4C1720] transition-colors"
            >
              Thư viện ảnh
            </a>
            <a
              href="#wishes"
              className="hover:text-[#4C1720] transition-colors"
            >
              Lời nhắn
            </a>
          </motion.header>

          {/* Center Opened Burgundy Envelope + Pop-out Cards */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8">
            <motion.div
              initial={{ scale: 1.35, y: 18, opacity: 0 }}
              animate={
                opened
                  ? { scale: 1, y: 0, opacity: 1 }
                  : { scale: 1.35, y: 18, opacity: 0 }
              }
              transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-10 flex flex-col items-center"
            >
              <div className="relative h-48 w-[20rem] sm:h-56 sm:w-[26rem]">
                {/* Back inner dark burgundy lining */}
                <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 rounded-b-sm bg-[#3A1016] shadow-[0_20px_36px_rgba(40,10,15,0.35)]" />

                {/* Open top triangular flap behind cards */}
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={opened ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
                    transformOrigin: "bottom",
                  }}
                  className="absolute inset-x-0 -top-14 sm:-top-16 h-22 sm:h-26 bg-[#4A171F]"
                />

                {/* 1. Far-left tilted card: Save The Date */}
                <motion.div
                  initial={{ y: 40, opacity: 0, rotate: 0 }}
                  animate={
                    opened
                      ? { y: -46, opacity: 1, rotate: -13 }
                      : { y: 40, opacity: 0, rotate: 0 }
                  }
                  transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1 sm:left-2 top-0 z-10 flex h-36 w-[6rem] sm:h-44 sm:w-[7.5rem] flex-col items-center justify-center rounded-sm border-2 border-[#4C1720] bg-[#F5EFE4] p-2 text-center shadow-lg"
                >
                  <span className="font-script text-xl sm:text-3xl leading-tight text-[#4C1720]">
                    Save
                    <br />
                    The Date
                  </span>
                </motion.div>

                {/* 2. Far-right tilted card: Date & Location */}
                <motion.div
                  initial={{ y: 40, opacity: 0, rotate: 0 }}
                  animate={
                    opened
                      ? { y: -44, opacity: 1, rotate: 13 }
                      : { y: 40, opacity: 0, rotate: 0 }
                  }
                  transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-1 sm:right-2 top-0 z-10 flex h-36 w-[6rem] sm:h-44 sm:w-[7.5rem] flex-col items-center justify-center rounded-sm border-2 border-[#4C1720] bg-[#F5EFE4] p-2 text-center shadow-lg"
                >
                  <span className="font-serif-display text-xs sm:text-base tracking-[0.08em] text-[#4C1720]">
                    24.12.2026
                  </span>
                  <span className="mt-1 font-script text-xs sm:text-base text-[#6A2530]">
                    Vĩnh Phúc
                  </span>
                </motion.div>

                {/* 3. Center-left Polaroid Wedding Photo (inside envelope) */}
                <motion.div
                  initial={{ y: 48, opacity: 0, scale: 0.92, rotate: 0 }}
                  animate={
                    opened
                      ? { y: -26, opacity: 1, scale: 1, rotate: -4 }
                      : { y: 48, opacity: 0, scale: 0.92, rotate: 0 }
                  }
                  transition={{ duration: 0.85, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxSrc("/images/portraits/HAJJ9224 copy.jpg")}
                  className="absolute left-[23%] sm:left-[24%] top-0 z-20 bg-[#FAF6EC] p-1.5 pb-4 shadow-xl cursor-zoom-in"
                >
                  <img
                    src="/images/portraits/HAJJ9224 copy.jpg"
                    alt="Kim Anh & Thành Đạt"
                    className="h-24 w-24 sm:h-30 sm:w-30 object-cover sepia-[0.12]"
                  />
                </motion.div>

                {/* 4. Center-right Cute Song Hy Cats (tucked inside envelope) */}
                <motion.div
                  initial={{ y: 48, opacity: 0, scale: 0.9, rotate: 0 }}
                  animate={
                    opened
                      ? { y: -22, opacity: 1, scale: 1, rotate: 6 }
                      : { y: 48, opacity: 0, scale: 0.9, rotate: 0 }
                  }
                  transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-[20%] sm:right-[21%] top-0 z-20"
                >
                  <motion.div
                    animate={{ y: [0, -3, 0], rotate: [-1.5, 1.5, -1.5] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="rounded-sm border border-[#4C1720]/20 bg-[#FAF6EC] p-1 pb-2 shadow-xl"
                  >
                    <img
                      src="/images/song-hy-cats.jpg"
                      alt="Mèo Song Hỷ"
                      className="h-24 w-20 sm:h-28 sm:w-24 object-cover"
                    />
                  </motion.div>
                </motion.div>

                {/* Front Burgundy Envelope Pocket (overlays bottom of all 4 items) */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 sm:h-48 overflow-hidden rounded-b-sm"
                  style={{
                    clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)",
                    background:
                      "linear-gradient(180deg, #521922 0%, #411219 100%)",
                  }}
                />
              </div>

              {/* Caption below opened envelope */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: -14,
                  clipPath: "inset(0 0 100% 0)",
                }}
                animate={
                  opened
                    ? { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
                    : { opacity: 0, y: -14, clipPath: "inset(0 0 100% 0)" }
                }
                transition={{ duration: 0.85, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 sm:mt-10 text-center text-[#4C1720]"
              >
                <p className="font-script text-4xl sm:text-5xl">
                  Save The Date
                </p>
                <p className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#6A2530]/85">
                  · Lễ Thành Hôn ·
                </p>
                <p className="mt-2 font-serif-display text-lg sm:text-xl uppercase tracking-[0.22em] text-[#4C1720]">
                  Kim Anh &amp; Thành Đạt
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Subtle scroll prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={opened ? { opacity: 0.7 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="relative z-10 text-center text-[10px] uppercase tracking-[0.28em] text-[#6A2530]"
          >
            Cuộn xuống để xem ảnh &amp; gửi lời chúc
          </motion.div>
        </section>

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

          {/* Cream Concept Board Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#F4EDE0] text-[#4C1720] px-5 py-10 sm:px-10 sm:py-14 shadow-[0_28px_60px_-20px_rgba(15,2,4,0.65)]"
          >
            {/* Delicate inner hairline border */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#4C1720]/18" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Row 1: Song Hỷ Seal Card + Landscape Polaroid 1 */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-6 items-center">
                {/* Red Song Hỷ Stationery Card */}
                <motion.div
                  initial={{ opacity: 0, rotate: -4, y: 14 }}
                  whileInView={{ opacity: 1, rotate: -3, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="sm:col-span-5 mx-auto w-full max-w-[15rem] border-2 border-[#7A1C28]/35 bg-[#FAF6EC] px-6 py-7 text-center shadow-[0_10px_24px_rgba(60,15,22,0.12)]"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-sm border border-[#7A1C28]/40 bg-[#7A1C28] text-[#FAF6EC] font-serif-display text-2xl shadow-sm">
                    囍
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#7A1C28]/75">
                    Bách niên giai lão
                  </p>
                  <p className="mt-2 font-serif-display italic text-lg text-[#4C1720]">
                    Trăm năm tình viên mãn
                  </p>
                  <p className="mt-2 text-[11px] tracking-[0.24em] text-[#6A2530]/80">
                    24 · 12 · 2026
                  </p>
                </motion.div>

                {/* Landscape Polaroid 1 */}
                <motion.div
                  initial={{ opacity: 0, rotate: 4, y: 16 }}
                  whileInView={{ opacity: 1, rotate: 2.5, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxSrc(GALLERY_LANDSCAPES[0].src)}
                  className="sm:col-span-7 mx-auto w-full max-w-[22rem] bg-[#FAF6EC] p-2.5 pb-6 shadow-[0_14px_30px_rgba(50,12,18,0.18)] cursor-zoom-in transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#3A1016]">
                    <img
                      src={GALLERY_LANDSCAPES[0].src}
                      alt={GALLERY_LANDSCAPES[0].alt}
                      className="h-full w-full object-cover sepia-[0.1]"
                    />
                  </div>
                  <p className="mt-3 text-center font-script text-xl text-[#4C1720]">
                    {GALLERY_LANDSCAPES[0].caption}
                  </p>
                </motion.div>
              </div>

              {/* Row 2: Landscape Polaroid 2 + Burgundy Oval Crest Badge */}
              <div className="mt-8 sm:mt-10 w-full grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-6 items-center">
                {/* Landscape Polaroid 2 */}
                <motion.div
                  initial={{ opacity: 0, rotate: -3, y: 16 }}
                  whileInView={{ opacity: 1, rotate: -2, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxSrc(GALLERY_LANDSCAPES[1].src)}
                  className="sm:col-span-7 order-2 sm:order-1 mx-auto w-full max-w-[22rem] bg-[#FAF6EC] p-2.5 pb-6 shadow-[0_14px_30px_rgba(50,12,18,0.18)] cursor-zoom-in transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#3A1016]">
                    <img
                      src={GALLERY_LANDSCAPES[1].src}
                      alt={GALLERY_LANDSCAPES[1].alt}
                      className="h-full w-full object-cover sepia-[0.1]"
                    />
                  </div>
                  <p className="mt-3 text-center font-script text-xl text-[#4C1720]">
                    {GALLERY_LANDSCAPES[1].caption}
                  </p>
                </motion.div>

                {/* Round/Oval Burgundy Heritage Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="sm:col-span-5 order-1 sm:order-2 mx-auto flex h-44 w-44 sm:h-48 sm:w-48 flex-col items-center justify-center rounded-full border border-[#F5EFE4]/30 bg-[#5C1923] p-5 text-center text-[#FAF6EC] shadow-[0_16px_32px_rgba(50,12,18,0.25)]"
                >
                  <div className="pointer-events-none absolute h-40 w-40 sm:h-44 sm:w-44 rounded-full border border-[#FAF6EC]/25" />
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#FAF6EC]/75">
                    Lễ Thành Hôn
                  </span>
                  <span className="mt-1.5 font-script text-3xl leading-none">
                    Kim Anh
                  </span>
                  <span className="font-script text-xl text-[#FAF6EC]/75">
                    &amp;
                  </span>
                  <span className="font-script text-3xl leading-none">
                    Thành Đạt
                  </span>
                  <span className="mt-2 text-[9px] uppercase tracking-[0.22em] text-[#FAF6EC]/75">
                    Vĩnh Phúc
                  </span>
                </motion.div>
              </div>

              {/* Cute Song Hy Cats Centerpiece bridging into the Fanned Polaroids */}
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 sm:mt-10 -mb-4 sm:-mb-6 z-20"
              >
                <motion.div
                  animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-sm border border-[#4C1720]/20 bg-[#FAF6EC] p-1.5 shadow-[0_14px_28px_rgba(50,12,18,0.2)]"
                >
                  <img
                    src="/images/song-hy-cats.jpg"
                    alt="Mèo Song Hỷ"
                    className="h-28 w-24 sm:h-32 sm:w-28 object-cover"
                  />
                </motion.div>
              </motion.div>

              {/* Row 3: Fanned Trio of Portrait Polaroids */}
              <div className="mt-12 sm:mt-16 flex flex-wrap sm:flex-nowrap items-center justify-center gap-4 sm:gap-0">
                {GALLERY_PORTRAITS.map((photo, idx) => {
                  const rotations = ["-rotate-6", "rotate-0", "rotate-6"];
                  const offsets = [
                    "sm:translate-x-4 sm:translate-y-2",
                    "z-10 sm:-translate-y-2",
                    "sm:-translate-x-4 sm:translate-y-2",
                  ];
                  return (
                    <motion.div
                      key={photo.src}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.8,
                        delay: idx * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setLightboxSrc(photo.src)}
                      className={`w-44 sm:w-52 bg-[#FAF6EC] p-2 pb-5 shadow-[0_14px_28px_rgba(45,10,16,0.22)] cursor-zoom-in transition-all duration-300 hover:z-20 hover:scale-[1.04] ${rotations[idx]} ${offsets[idx]}`}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#3A1016]">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover sepia-[0.1]"
                        />
                      </div>
                      <p className="mt-2.5 text-center font-script text-lg text-[#4C1720]">
                        {photo.caption}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Script Signature */}
              <p className="mt-10 sm:mt-12 font-script text-4xl sm:text-5xl text-[#4C1720]">
                Chuyện tình của chúng mình
              </p>
            </div>
          </motion.div>
        </section>

        {/* GUESTBOOK / WISHES SECTION */}
        <RsvpAndWishes
          invitationCode={invitation.code}
          defaultName={invitation.guest_name}
          defaultSide={invitation.side}
        />
      </main>

      {/* MINIMAL VINTAGE FOOTER */}
      <footer className="border-t border-[#F5EFE4]/12 py-14 sm:py-16 px-6 text-center bg-[#270B0F]">
        <p className="font-script text-4xl sm:text-5xl font-normal text-[#F5EFE4]/90">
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
