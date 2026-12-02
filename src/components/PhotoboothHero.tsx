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

function FilmStrip({
  onPhotoClick,
  compact = false,
}: {
  onPhotoClick: (src: string) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex gap-1 bg-[#FAF6EC] shadow-[0_18px_36px_rgba(12,2,4,0.55)] ${
        compact ? "px-1 py-1.5" : "px-1.5 py-2"
      }`}
    >
      <FilmSprockets />
      <div
        className={`flex flex-col gap-1 ${
          compact ? "w-16 sm:w-20" : "w-20 sm:w-24 gap-1.5"
        }`}
      >
        {FILMSTRIP_PHOTOS.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            onClick={() => onPhotoClick(photo.src)}
            className={`w-full object-cover cursor-zoom-in transition-transform duration-300 hover:scale-[1.03] ${
              compact ? "h-14 sm:h-[70px]" : "h-16 sm:h-20"
            }`}
          />
        ))}
      </div>
      <FilmSprockets />
    </div>
  );
}

function ScallopedLaceFrame({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="relative p-[10px] sm:p-[13px] cursor-zoom-in group"
    >
      {/* Delicate scalloped ivory lace SVG border */}
      <svg
        viewBox="0 0 320 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_28px_rgba(12,2,4,0.55)]"
      >
        <defs>
          <pattern
            id="lace-scallop-h"
            width="16"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 12 Q 8 0 16 12"
              fill="none"
              stroke="#FAF6EC"
              strokeWidth="1.4"
              strokeOpacity="0.9"
            />
            <circle cx="8" cy="7" r="1.4" fill="#FAF6EC" fillOpacity="0.75" />
            <circle cx="4" cy="10" r="0.8" fill="#FAF6EC" fillOpacity="0.65" />
            <circle cx="12" cy="10" r="0.8" fill="#FAF6EC" fillOpacity="0.65" />
          </pattern>
        </defs>
        {/* Outer subtle lace halo */}
        <rect
          x="4"
          y="4"
          width="312"
          height="232"
          fill="none"
          stroke="#FAF6EC"
          strokeOpacity="0.85"
          strokeWidth="2.5"
          strokeDasharray="3 3"
        />
        <rect
          x="7"
          y="7"
          width="306"
          height="226"
          fill="none"
          stroke="#FAF6EC"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="1.5 2.5"
        />
      </svg>

      {/* Scalloped lace CSS border effect + white mat */}
      <div
        className="relative bg-[#FAF6EC] p-1.5 sm:p-2 shadow-[0_20px_42px_rgba(12,2,4,0.62)]"
        style={{
          outline: "3px dotted rgba(250, 246, 236, 0.88)",
          outlineOffset: "2px",
        }}
      >
        <div className="aspect-[4/3] overflow-hidden bg-[#1B1212]">
          {children}
        </div>
      </div>
    </div>
  );
}

function PostcardInvite() {
  return (
    <div className="relative bg-[#F5F1E8] p-2 sm:p-2.5 text-[#6E1822] shadow-[0_18px_36px_rgba(12,2,4,0.52)]">
      {/* Double vintage black/sepia border */}
      <div className="border border-[#2A1C1D]/80 p-[3px]">
        <div className="relative border border-[#2A1C1D]/70 px-3 pt-4 pb-3 sm:px-4 sm:pt-5 sm:pb-4">
          {/* Postmark stamp + wavy cancellation lines (top-right) */}
          <svg
            viewBox="0 0 96 42"
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1.5 h-7 w-16 sm:h-9 sm:w-20 opacity-65"
          >
            <g fill="none" stroke="#2A1C1D" strokeWidth="1">
              <path d="M 2 10 Q 10 6 18 10 T 34 10 T 50 10" />
              <path d="M 2 16 Q 10 12 18 16 T 34 16 T 50 16" />
              <path d="M 2 22 Q 10 18 18 22 T 34 22 T 50 22" />
              <path d="M 2 28 Q 10 24 18 28 T 34 28 T 50 28" />
              <circle cx="68" cy="21" r="15" />
              <circle cx="68" cy="21" r="10.5" strokeDasharray="2 1.5" />
            </g>
            <text
              x="68"
              y="23"
              textAnchor="middle"
              fontSize="4.5"
              fill="#2A1C1D"
              letterSpacing="0.8"
            >
              POST OFFICE
            </text>
          </svg>

          {/* Line 1: You are invited! */}
          <div className="relative border-b border-[#2A1C1D]/55 pb-1">
            <p className="font-script text-[22px] sm:text-[30px] leading-none text-[#781822] whitespace-nowrap">
              You are invited!
            </p>
          </div>

          {/* Line 2: blank writing line */}
          <div className="mt-4 sm:mt-5 border-b border-[#2A1C1D]/55" />

          {/* Line 3: Date */}
          <div className="mt-2 sm:mt-2.5 border-b border-[#2A1C1D]/55 pb-0.5 pr-2 text-right">
            <p className="font-script text-lg sm:text-2xl leading-none text-[#781822] tracking-wide">
              24.12.2026
            </p>
          </div>

          {/* Line 4: bottom writing line */}
          <div className="mt-4 sm:mt-5 border-b border-[#2A1C1D]/55" />
        </div>
      </div>
    </div>
  );
}

function WhiteSwallows() {
  return (
    <svg
      viewBox="0 0 180 175"
      aria-hidden="true"
      className="h-full w-full drop-shadow-[0_10px_16px_rgba(12,2,4,0.48)]"
    >
      <defs>
        <linearGradient id="swallow-upper" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDFBF7" />
          <stop offset="65%" stopColor="#EFE9E0" />
          <stop offset="100%" stopColor="#DFD7CC" />
        </linearGradient>
        <linearGradient id="swallow-lower" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF6F0" />
          <stop offset="70%" stopColor="#EBE4DA" />
          <stop offset="100%" stopColor="#D8CFC3" />
        </linearGradient>
      </defs>
      {/* Upper flying swallow */}
      <path
        d="M 42 78 C 30 48, 28 22, 34 8 C 40 26, 52 54, 68 70 C 84 54, 102 40, 118 32 C 102 52, 92 70, 82 88 C 86 92, 92 95, 97 99 C 90 104, 82 106, 72 106 C 54 124, 30 142, 8 158 C 22 140, 34 124, 44 110 C 30 120, 16 130, 4 138 C 18 122, 34 102, 42 78 Z"
        fill="url(#swallow-upper)"
      />
      {/* Lower flying swallow */}
      <path
        d="M 102 128 C 108 108, 118 92, 130 78 C 122 98, 116 114, 114 128 C 132 122, 152 116, 174 112 C 154 124, 138 134, 122 142 C 138 144, 156 146, 170 150 C 148 154, 128 156, 112 162 C 94 168, 76 170, 60 168 C 72 162, 80 154, 86 144 C 92 138, 98 134, 102 128 Z"
        fill="url(#swallow-lower)"
      />
    </svg>
  );
}

export function PhotoboothHero({ opened, onPhotoClick }: PhotoboothHeroProps) {
  const [phase, setPhase] = useState<"printing" | "collage">("printing");

  useEffect(() => {
    if (!opened) return;
    const timer = window.setTimeout(() => {
      setPhase("collage");
    }, 4600);
    return () => window.clearTimeout(timer);
  }, [opened]);

  const isCollage = phase === "collage";

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#61171D] text-[#F5EFE4] flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-6">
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
      <div className="relative z-20 my-auto mx-auto flex w-full max-w-[420px] sm:max-w-[500px] aspect-[723/1024] items-center justify-center">
        {/* Photobooth Housing (shown during printing, fades out when collage forms) */}
        <AnimatePresence>
          {opened && !isCollage && (
            <motion.div
              key="photobooth-box"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 0.9,
                transition: { duration: 0.7, ease: EASE_LUXURY },
              }}
              transition={{ duration: 0.8, ease: EASE_LUXURY }}
              onClick={() => setPhase("collage")}
              className="relative z-20 w-64 sm:w-72 bg-[#410E13] p-3.5 sm:p-4 shadow-[0_26px_54px_-14px_rgba(15,2,4,0.75)] border border-[#D9C3A3]/30 cursor-pointer"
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
                  <FilmStrip onPhotoClick={onPhotoClick} />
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
        {/* PHASE 2: COLLAGE ELEMENTS MATCHING CONCEPT BOARD SAMPLE         */}
        {/* =============================================================== */}
        {isCollage && (
          <div className="relative h-full w-full">
            {/* 1. Top-Left Cream Textured Envelope */}
            <motion.img
              src="/images/concept/cream-envelope.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.88, y: -14 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -23 }}
              transition={{ duration: 0.85, delay: 0.2, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[3%] top-[18%] z-10 w-[49%] drop-shadow-[0_14px_26px_rgba(12,2,4,0.48)] select-none"
            />

            {/* 2. Top-Right Ivory Lace Fan */}
            <motion.img
              src="/images/concept/ivory-lace-fan.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 4 }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE_LUXURY }}
              className="pointer-events-none absolute right-[4%] top-[7%] z-10 w-[48%] drop-shadow-[0_10px_20px_rgba(12,2,4,0.4)] select-none"
            />

            {/* 3. Top-Center Dark Velvet Rose (rotated so bud extends left) */}
            <motion.img
              src="/images/concept/velvet-rose.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.8, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 185 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[18%] top-[2%] z-20 w-[33%] drop-shadow-[0_12px_20px_rgba(12,2,4,0.5)] select-none"
            />

            {/* 4. Center B&W Landscape Photo with Scalloped Lace Border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -8 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE_LUXURY }}
              className="absolute left-[18%] top-[24%] z-20 w-[64%]"
            >
              <ScallopedLaceFrame
                onClick={() => onPhotoClick("/images/walk.jpg")}
              >
                <img
                  src="/images/walk.jpg"
                  alt="Kim Anh & Thành Đạt"
                  className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </ScallopedLaceFrame>
            </motion.div>

            {/* 5. Dropped 3-Photo Film Strip (settled into lower-left tilted spot) */}
            <motion.div
              initial={{ y: -160, x: 70, rotate: 0, opacity: 0.9 }}
              animate={{ y: 0, x: 0, rotate: -12, opacity: 1 }}
              transition={{ duration: 1.0, ease: EASE_LUXURY }}
              className="absolute left-[7%] bottom-[8%] z-30"
            >
              <FilmStrip onPhotoClick={onPhotoClick} compact />
            </motion.div>

            {/* 6. Burgundy Wax Seal (K&Đ) bridging filmstrip & B&W photo */}
            <motion.img
              src="/images/concept/wax-seal.png"
              alt="K&Đ Wax Seal"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[28%] top-[53%] z-40 w-[14%] drop-shadow-[0_10px_18px_rgba(12,2,4,0.58)] select-none"
            />

            {/* 7. Lower-Right Postcard ("You are invited! 24.12.2026") */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: 18, rotate: 5 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 13 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE_LUXURY }}
              className="absolute right-[4%] bottom-[13%] z-25 w-[55%]"
            >
              <PostcardInvite />
            </motion.div>

            {/* 8. Middle-Right Red Chinese Knot + Gold Beads */}
            <motion.img
              src="/images/concept/chinese-knot.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.85, delay: 0.6, ease: EASE_LUXURY }}
              className="pointer-events-none absolute right-[1%] top-[33%] z-40 w-[26%] drop-shadow-[0_12px_20px_rgba(12,2,4,0.5)] select-none"
            />

            {/* 9. Bottom-Center Large Dark Velvet Rose */}
            <motion.img
              src="/images/concept/velvet-rose.png"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.8, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 6 }}
              transition={{ duration: 0.85, delay: 0.65, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[30%] bottom-[1%] z-40 w-[55%] drop-shadow-[0_14px_22px_rgba(12,2,4,0.55)] select-none"
            />

            {/* 10. Bottom-Left Two White Swallows */}
            <motion.div
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.85, delay: 0.75, ease: EASE_LUXURY }}
              className="pointer-events-none absolute left-[2%] bottom-[1%] z-40 w-[34%] aspect-[180/175]"
            >
              <WhiteSwallows />
            </motion.div>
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
