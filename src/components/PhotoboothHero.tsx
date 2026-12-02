"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PhotoboothHeroProps {
  opened: boolean;
  onPhotoClick: (src: string) => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FILMSTRIP_PHOTOS = [
  {
    src: "/images/portraits/HAJJ9224 copy.jpg",
    alt: "Kim Anh & Thành Đạt 1",
  },
  {
    src: "/images/portraits/HAJJ9156(1) copy.jpg",
    alt: "Kim Anh & Thành Đạt 2",
  },
  {
    src: "/images/portraits/HAJJ8884 copy.jpg",
    alt: "Kim Anh & Thành Đạt 3",
  },
];

const COLLAGE_PRELOAD_SRCS = [
  "/images/concept/background.webp",
  "/images/concept/couple-bw.webp",
  "/images/concept/frame.webp",
  "/images/concept/cream-envelope.webp",
  "/images/concept/ivory-lace-fan.webp",
  "/images/concept/rose.webp",
  "/images/concept/velvet-rose.webp",
  "/images/concept/roller.webp",
  "/images/concept/letter.webp",
  "/images/concept/wax-seal.webp",
  "/images/concept/chinese-knot.webp",
  "/images/concept/swallows.webp",
];

function FilmSprockets() {
  return (
    <div className="flex flex-col justify-between py-1">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="block h-1.5 w-1 rounded-[1px] bg-[#5B151B]/85"
        />
      ))}
    </div>
  );
}

function PrintingFilmStrip({
  onPhotoClick,
}: {
  onPhotoClick: (src: string) => void;
}) {
  return (
    <div className="flex gap-1 bg-[#FAF6EC] px-1.5 py-2 shadow-[0_18px_36px_rgba(12,2,4,0.55)]">
      <FilmSprockets />
      <div className="flex flex-col gap-1.5 w-20 sm:w-24">
        {FILMSTRIP_PHOTOS.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            onClick={() => onPhotoClick(photo.src)}
            className="h-16 sm:h-20 w-full object-cover cursor-zoom-in transition-transform duration-300 hover:scale-[1.03]"
          />
        ))}
      </div>
      <FilmSprockets />
    </div>
  );
}

function CollageFilmStrip({
  onPhotoClick,
}: {
  onPhotoClick: (src: string) => void;
}) {
  return (
    <div className="relative aspect-[508/900] w-full">
      {/* 3 clickable photos aligned to the exact -15.8deg windows of roller.webp */}
      <div
        className="absolute left-[30%] top-[12.5%] h-[75%] w-[40%] flex flex-col justify-between gap-[2.8%]"
        style={{ transform: "rotate(-15.8deg)" }}
      >
        {FILMSTRIP_PHOTOS.map((photo) => (
          <div key={photo.src} className="relative flex-1 overflow-hidden bg-[#1B1212]">
            <img
              src={photo.src}
              alt={photo.alt}
              onClick={() => onPhotoClick(photo.src)}
              className="h-full w-full object-cover cursor-zoom-in transition-transform duration-300 hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
      {/* Pre-tilted vintage filmstrip frame overlay */}
      <img
        src="/images/concept/roller.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(12,2,4,0.55)] select-none"
      />
    </div>
  );
}

function PostcardInvite() {
  return (
    <div className="relative aspect-[1100/892] w-full">
      <img
        src="/images/concept/letter.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none h-full w-full object-contain drop-shadow-[0_16px_30px_rgba(12,2,4,0.52)] select-none"
      />
      {/* Handwritten invitation text aligned to exact 17.3deg ruling lines of letter.webp */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ transform: "rotate(17.3deg)" }}
      >
        <p className="font-dakota absolute left-[17%] top-[33%] text-[24px] sm:text-[34px] leading-none text-[#781822] whitespace-nowrap">
          You are invited!
        </p>
        <p className="font-clodia absolute right-[20%] top-[53%] text-[18px] sm:text-[25px] leading-none text-[#781822] whitespace-nowrap">
          24.12.2026
        </p>
      </div>
    </div>
  );
}

export function PhotoboothHero({ opened, onPhotoClick }: PhotoboothHeroProps) {
  const [phase, setPhase] = useState<"printing" | "collage">("printing");

  useEffect(() => {
    COLLAGE_PRELOAD_SRCS.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!opened) return;
    const timer = window.setTimeout(() => {
      setPhase("collage");
    }, 4600);
    return () => window.clearTimeout(timer);
  }, [opened]);

  const isCollage = phase === "collage";

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#61171D] text-[#F5EFE4] flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-6"
      style={{
        backgroundImage: "url('/images/concept/background.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Top Minimal Nav */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.8, delay: 0.15, ease: EASE_LUXURY }}
        className="relative z-40 flex items-center justify-center gap-6 sm:gap-8 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F5EFE4]/80"
      >
        <a href="#top" className="hover:text-white transition-colors">
          Trang chủ
        </a>
        <a href="#gallery" className="hover:text-white transition-colors">
          Thư viện ảnh
        </a>
        <a href="#wishes" className="hover:text-white transition-colors">
          Lời nhắn
        </a>
      </motion.header>

      {/* ================================================================= */}
      {/* PHASE 1: PHOTOBOOTH PRINTING -> PHASE 2: COLLAGE COMPOSITION       */}
      {/* ================================================================= */}
      <div className="relative z-20 my-auto mx-auto flex w-full max-w-[460px] sm:max-w-[580px] lg:max-w-[640px] aspect-[723/1024] items-center justify-center">
        {/* Photobooth Housing (shown during printing, fades out smoothly when collage forms) */}
        <AnimatePresence>
          {opened && !isCollage && (
            <motion.div
              key="photobooth-box"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: -10,
                transition: { duration: 0.55, ease: EASE_LUXURY },
              }}
              transition={{ duration: 0.8, ease: EASE_LUXURY }}
              onClick={() => setPhase("collage")}
              className="absolute z-30 w-64 sm:w-72 bg-[#410E13] p-3.5 sm:p-4 shadow-[0_26px_54px_-14px_rgba(15,2,4,0.75)] border border-[#D9C3A3]/30 cursor-pointer will-change-transform"
            >
              <div className="relative z-20 mx-auto mb-1.5 flex flex-col items-center">
                <span className="mb-1 text-[10px] tracking-[0.28em] text-[#D9C3A3]/85">
                  囍 · K &amp; Đ · 囍
                </span>
                <div className="h-2.5 w-full bg-[#2B080B] shadow-sm flex items-center justify-center">
                  <div className="h-1 w-24 sm:w-28 rounded-full bg-[#120203]" />
                </div>
              </div>

              <div
                className="relative h-80 sm:h-88 w-full overflow-hidden flex flex-col items-center justify-between"
                style={{
                  background:
                    "linear-gradient(180deg, #240609 0%, #380C11 48%, #471117 100%)",
                  boxShadow: "inset 0 12px 24px rgba(10, 1, 2, 0.75)",
                }}
              >
                {/* Slow printing strip inside photobooth */}
                <motion.div
                  initial={{ y: -150, clipPath: "inset(0 0 100% 0)" }}
                  animate={{
                    y: [-150, 6, 16],
                    clipPath: [
                      "inset(0 0 100% 0)",
                      "inset(0 0 0% 0)",
                      "inset(0 0 0% 0)",
                    ],
                  }}
                  transition={{
                    duration: 4.0,
                    delay: 0.35,
                    times: [0, 0.72, 1],
                    ease: EASE_LUXURY,
                  }}
                  className="relative z-10 mt-1"
                >
                  <PrintingFilmStrip onPhotoClick={onPhotoClick} />
                </motion.div>

                <div
                  className="relative h-10 w-full shrink-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(45deg, #EAE3D2 25%, transparent 25%), linear-gradient(-45deg, #EAE3D2 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #EAE3D2 75%), linear-gradient(-45deg, transparent 75%, #EAE3D2 75%)",
                    backgroundSize: "22px 22px",
                    backgroundPosition: "0 0, 0 11px, 11px -11px, -11px 0px",
                    backgroundColor: "#410E13",
                    transform: "perspective(180px) rotateX(45deg)",
                    transformOrigin: "bottom",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =============================================================== */}
        {/* PHASE 2: COLLAGE ELEMENTS USING OPTIMIZED WEBP ASSETS           */}
        {/* =============================================================== */}
        {isCollage && (
          <div className="relative h-full w-full">
            {/* 1. Top-Left Cream Textured Envelope (tucked behind B&W frame) */}
            <motion.img
              src="/images/concept/cream-envelope.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.25, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[-2%] top-[9%] z-10 w-[58%] select-none will-change-transform"
            />

            {/* 2. Top-Right Ivory Lace Fan (tucked behind B&W frame) */}
            <motion.img
              src="/images/concept/ivory-lace-fan.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              transition={{ duration: 0.95, delay: 0.32, ease: EASE_LUXURY }}
              className="pointer-events-none absolute right-[1%] top-[5%] z-10 w-[57%] select-none will-change-transform"
            />

            {/* 3. Top-Center Dark Velvet Rose */}
            <motion.img
              src="/images/concept/rose.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.93, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.42, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[19%] top-[4%] z-20 w-[35%] drop-shadow-[0_12px_20px_rgba(12,2,4,0.5)] select-none will-change-transform"
            />

            {/* 4. Center B&W Landscape Photo with Scalloped Lace Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.28, ease: EASE_LUXURY }}
              onClick={() => onPhotoClick("/images/concept/couple-bw.webp")}
              className="absolute left-[3%] top-[16%] z-20 w-[94%] aspect-[1200/842] cursor-zoom-in group will-change-transform"
            >
              <div
                className="absolute left-[21.5%] top-[19.8%] h-[53%] w-[57%] overflow-hidden bg-[#1B1212]"
                style={{ transform: "rotate(-7.7deg)" }}
              >
                <img
                  src="/images/concept/couple-bw.webp"
                  alt="Kim Anh & Thành Đạt"
                  className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <img
                src="/images/concept/frame.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(12,2,4,0.58)] select-none"
              />
            </motion.div>

            {/* 5. Dropped 3-Photo Film Strip (larger & tucked under bottom-left of B&W frame) */}
            <motion.div
              initial={{ y: -70, x: 45, opacity: 0 }}
              animate={{ y: 0, x: 0, opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.12, ease: EASE_LUXURY }}
              className="absolute left-[1%] bottom-[10%] z-30 w-[41%] will-change-transform"
            >
              <CollageFilmStrip onPhotoClick={onPhotoClick} />
            </motion.div>

            {/* 6. Burgundy Wax Seal (K&Đ) bridging filmstrip, B&W photo & postcard */}
            <motion.img
              src="/images/concept/wax-seal.webp"
              alt="K&Đ Wax Seal"
              initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.8, delay: 0.48, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[29%] top-[53%] z-40 w-[15%] select-none will-change-transform"
            />

            {/* 7. Lower-Right Postcard ("You are invited! 24.12.2026") tucked beneath main photo */}
            <motion.div
              initial={{ opacity: 0, x: 14, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.95, delay: 0.36, ease: EASE_LUXURY }}
              className="absolute right-[2%] bottom-[16%] z-10 w-[68%] will-change-transform"
            >
              <PostcardInvite />
            </motion.div>

            {/* 8. Middle-Right Red Chinese Knot + Gold Beads */}
            <motion.img
              src="/images/concept/chinese-knot.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.52, ease: EASE_LUXURY }}
              className="pointer-events-none absolute right-[2%] top-[31%] z-40 w-[29%] select-none will-change-transform"
            />

            {/* 9. Bottom-Center Large Dark Velvet Rose */}
            <motion.img
              src="/images/concept/velvet-rose.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.94, y: 12, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 4 }}
              transition={{ duration: 0.9, delay: 0.56, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[26%] bottom-[6%] z-40 w-[60%] drop-shadow-[0_14px_22px_rgba(12,2,4,0.55)] select-none will-change-transform"
            />

            {/* 10. Bottom-Left Two White Swallows */}
            <motion.img
              src="/images/concept/swallows.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: -14, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[0%] bottom-[5%] z-40 w-[36%] select-none will-change-transform"
            />
          </div>
        )}
      </div>

      {/* Subtle scroll prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isCollage ? { opacity: 0.75 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-40 text-center text-[10px] uppercase tracking-[0.28em] text-[#F5EFE4]"
      >
        Cuộn xuống để xem album ảnh &amp; gửi lời chúc
      </motion.div>
    </section>
  );
}
