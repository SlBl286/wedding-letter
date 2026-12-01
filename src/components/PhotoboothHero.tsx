"use client";

import { motion } from "framer-motion";

interface PhotoboothHeroProps {
  opened: boolean;
  onPhotoClick: (src: string) => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PHOTOBOOTH_PHOTOS = [
  {
    src: "/images/portraits/HAJJ9224 copy.jpg",
    alt: "Kim Anh & Thành Đạt 1",
  },
  {
    src: "/images/portraits/HAJJ8884 copy.jpg",
    alt: "Kim Anh & Thành Đạt 2",
  },
  {
    src: "/images/portraits/HAJJ9156(1) copy.jpg",
    alt: "Kim Anh & Thành Đạt 3",
  },
];

function ChineseKnotTassel() {
  return (
    <svg
      viewBox="0 0 90 260"
      aria-hidden="true"
      className="h-44 sm:h-56 md:h-64 w-auto drop-shadow-[0_10px_18px_rgba(60,10,16,0.28)]"
    >
      <defs>
        <linearGradient id="knot-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B81D24" />
          <stop offset="50%" stopColor="#8F1118" />
          <stop offset="100%" stopColor="#6B0A0F" />
        </linearGradient>
      </defs>
      {/* Top hanging loop */}
      <path
        d="M 45 6 C 34 6, 30 34, 42 54 C 45 59, 45 59, 48 54 C 60 34, 56 6, 45 6 Z"
        fill="none"
        stroke="url(#knot-red)"
        strokeWidth="3.5"
      />
      {/* Traditional Pan Chang / Lucky Knot loops */}
      <g fill="none" stroke="url(#knot-red)" strokeWidth="4.2" strokeLinecap="round">
        <path d="M 45 54 C 24 54, 14 70, 26 84 C 36 96, 54 64, 64 76 C 76 90, 62 110, 45 104" />
        <path d="M 45 54 C 66 54, 76 70, 64 84 C 54 96, 36 64, 26 76 C 14 90, 28 110, 45 104" />
        <circle cx="45" cy="80" r="14" strokeWidth="3.2" />
        <circle cx="24" cy="80" r="8" strokeWidth="3" />
        <circle cx="66" cy="80" r="8" strokeWidth="3" />
        <circle cx="45" cy="108" r="6" strokeWidth="3.2" />
      </g>
      {/* Knot collar */}
      <rect x="38" y="114" width="14" height="8" rx="3" fill="#6B0A0F" />
      <rect x="39" y="116" width="12" height="3" rx="1.5" fill="#D4AF37" opacity="0.7" />
      {/* Flowing silk tassel strands */}
      <g stroke="url(#knot-red)" strokeLinecap="round">
        {[-12, -9, -6, -3, 0, 3, 6, 9, 12].map((dx, i) => (
          <line
            key={i}
            x1={45 + dx * 0.4}
            y1="122"
            x2={45 + dx}
            y2={236 + (i % 3) * 5}
            strokeWidth={i % 2 === 0 ? "2.4" : "1.8"}
            opacity={0.88}
          />
        ))}
      </g>
    </svg>
  );
}

function PaperCutCranes() {
  return (
    <svg
      viewBox="0 0 220 140"
      aria-hidden="true"
      className="h-24 sm:h-32 md:h-36 w-auto drop-shadow-[0_8px_14px_rgba(76,23,32,0.18)]"
    >
      {/* Auspicious clouds */}
      <g fill="none" stroke="#8C1822" strokeWidth="2.2" strokeLinecap="round">
        <path d="M 18 112 Q 30 96 48 104 Q 62 90 82 104 Q 98 96 108 112 Z" fill="#FAF6EC" fillOpacity="0.6" />
        <path d="M 104 122 Q 120 104 140 112 Q 158 96 178 110 Q 194 104 202 122 Z" fill="#FAF6EC" fillOpacity="0.6" />
        <path d="M 96 36 Q 112 22 130 30 Q 146 18 162 34" />
      </g>
      {/* Left Origami / Paper-cut Crane */}
      <g transform="translate(22, 26)">
        <polygon points="36,42 10,20 44,24" fill="#8C1822" />
        <polygon points="36,42 68,14 54,44" fill="#A6212C" />
        <polygon points="36,42 54,44 38,62 24,52" fill="#701018" />
        <polygon points="24,52 6,40 16,56" fill="#8C1822" />
        <polygon points="54,44 76,34 66,46" fill="#701018" />
        {/* Paper-cut floral pattern on wing */}
        <circle cx="48" cy="30" r="2.2" fill="#FAF6EC" />
        <circle cx="56" cy="24" r="1.6" fill="#FAF6EC" />
      </g>
      {/* Right Origami / Paper-cut Crane */}
      <g transform="translate(116, 40) scale(0.9)">
        <polygon points="36,42 10,20 44,24" fill="#8C1822" />
        <polygon points="36,42 68,14 54,44" fill="#A6212C" />
        <polygon points="36,42 54,44 38,62 24,52" fill="#701018" />
        <polygon points="24,52 6,40 16,56" fill="#8C1822" />
        <polygon points="54,44 76,34 66,46" fill="#701018" />
        <circle cx="48" cy="30" r="2.2" fill="#FAF6EC" />
        <circle cx="56" cy="24" r="1.6" fill="#FAF6EC" />
      </g>
    </svg>
  );
}

function PaperCutButterflies() {
  return (
    <svg
      viewBox="0 0 110 110"
      aria-hidden="true"
      className="h-20 sm:h-24 w-auto drop-shadow-[0_6px_12px_rgba(76,23,32,0.2)]"
    >
      {/* Upper butterfly */}
      <g transform="translate(56, 26) rotate(18)">
        <path
          d="M 0 0 C -14 -16, -28 -6, -18 8 C -24 18, -10 22, 0 10 C 10 22, 24 18, 18 8 C 28 -6, 14 -16, 0 0 Z"
          fill="#8C1822"
        />
        <circle cx="-11" cy="2" r="2.2" fill="#FAF6EC" />
        <circle cx="11" cy="2" r="2.2" fill="#FAF6EC" />
        <path d="M -2 -2 Q -6 -12 -10 -14 M 2 -2 Q 6 -12 10 -14" stroke="#6B0A0F" strokeWidth="1.2" fill="none" />
      </g>
      {/* Lower smaller butterfly */}
      <g transform="translate(32, 68) rotate(-14) scale(0.78)">
        <path
          d="M 0 0 C -14 -16, -28 -6, -18 8 C -24 18, -10 22, 0 10 C 10 22, 24 18, 18 8 C 28 -6, 14 -16, 0 0 Z"
          fill="#9E222D"
        />
        <circle cx="-11" cy="2" r="2.2" fill="#FAF6EC" />
        <circle cx="11" cy="2" r="2.2" fill="#FAF6EC" />
        <path d="M -2 -2 Q -6 -12 -10 -14 M 2 -2 Q 6 -12 10 -14" stroke="#6B0A0F" strokeWidth="1.2" fill="none" />
      </g>
    </svg>
  );
}

function PlumFanCard() {
  return (
    <div className="relative h-40 w-28 sm:h-52 sm:w-36 overflow-hidden rounded-sm bg-[#4A121B] shadow-[0_18px_36px_rgba(32,6,10,0.35)] border border-[#D9C3A3]/30">
      <svg viewBox="0 0 140 200" aria-hidden="true" className="h-full w-full">
        {/* Top-left cream plum blossom branch */}
        <path d="M -6 18 Q 28 24 58 44" stroke="#7A494E" strokeWidth="1.8" fill="none" />
        <path d="M 24 23 Q 38 10 54 12" stroke="#7A494E" strokeWidth="1.2" fill="none" />
        {[
          { cx: 18, cy: 22, r: 9 },
          { cx: 40, cy: 32, r: 7.5 },
          { cx: 56, cy: 44, r: 6 },
          { cx: 48, cy: 13, r: 6.5 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.cx}, ${f.cy})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse
                key={a}
                cx={0}
                cy={-f.r * 0.5}
                rx={f.r * 0.44}
                ry={f.r * 0.56}
                fill="#F5ECE0"
                stroke="#C9B29B"
                strokeWidth="0.5"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx={0} cy={0} r={f.r * 0.22} fill="#8C3B43" />
          </g>
        ))}

        {/* Bottom-right traditional cream/gold paper fan */}
        <g transform="translate(120, 196)">
          <path
            d="M 0 0 L -96 -28 A 100 100 0 0 1 12 -98 Z"
            fill="#E8D8C3"
            stroke="#B89B78"
            strokeWidth="1"
          />
          {[-72, -58, -44, -30, -16].map((deg, idx) => (
            <line
              key={idx}
              x1={0}
              y1={0}
              x2={Math.cos((deg * Math.PI) / 180) * 95}
              y2={Math.sin((deg * Math.PI) / 180) * 95}
              stroke="#6B3D2E"
              strokeWidth="0.8"
              opacity="0.45"
            />
          ))}
        </g>

        {/* Cream plum blossoms perched on the fan */}
        {[
          { cx: 74, cy: 138, r: 9.5 },
          { cx: 96, cy: 124, r: 8 },
          { cx: 56, cy: 152, r: 7 },
        ].map((f, i) => (
          <g key={`b-${i}`} transform={`translate(${f.cx}, ${f.cy})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse
                key={a}
                cx={0}
                cy={-f.r * 0.5}
                rx={f.r * 0.44}
                ry={f.r * 0.56}
                fill="#F5ECE0"
                stroke="#C9B29B"
                strokeWidth="0.5"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx={0} cy={0} r={f.r * 0.22} fill="#8C3B43" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function PhotoboothHero({ opened, onPhotoClick }: PhotoboothHeroProps) {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#EAE3D2] text-[#4C1720] flex flex-col justify-between py-8 sm:py-10 px-4 sm:px-6">
      {/* Subtle East-Asian inner hairline border */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#4C1720]/15" />

      {/* Top Minimal Nav */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: 0.8, delay: 0.15, ease: EASE_LUXURY }}
        className="relative z-30 flex items-center justify-center gap-6 sm:gap-8 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#4C1720]/80"
      >
        <a href="#top" className="hover:text-[#4C1720] transition-colors">
          Trang chủ
        </a>
        <a href="#gallery" className="hover:text-[#4C1720] transition-colors">
          Thư viện ảnh
        </a>
        <a href="#wishes" className="hover:text-[#4C1720] transition-colors">
          Lời nhắn
        </a>
      </motion.header>

      {/* Center Stage: Photobooth + Layered East-Asian Concept Board Elements */}
      <div className="relative z-20 my-auto mx-auto flex w-full max-w-4xl flex-col items-center justify-center py-6 sm:py-8">
        {/* ELEMENT 1 (Top-Left): Embossed KĐ Burgundy Card */}
        <motion.div
          initial={{ opacity: 0, x: -24, y: -12, rotate: -10 }}
          animate={
            opened
              ? { opacity: 1, x: 0, y: 0, rotate: -6 }
              : { opacity: 0, x: -24, y: -12, rotate: -10 }
          }
          transition={{ duration: 1.0, delay: 2.8, ease: EASE_LUXURY }}
          className="hidden sm:flex absolute left-2 md:left-6 top-6 md:top-10 z-10 h-40 w-28 md:h-48 md:w-36 items-center justify-center rounded-sm bg-[#4A141D] shadow-[0_18px_36px_rgba(32,6,10,0.32)] border border-[#D9C3A3]/25"
        >
          <span
            className="font-serif-display text-4xl md:text-5xl tracking-[0.04em] text-[#350B11] select-none"
            style={{
              textShadow:
                "1px 1px 0 rgba(255,230,220,0.14), -1px -1px 1px rgba(15,2,4,0.65)",
            }}
          >
            KĐ
          </span>
        </motion.div>

        {/* ELEMENT 2 (Top-Right): Red Chinese Knot & Tassel + Butterflies */}
        <motion.div
          initial={{ opacity: 0, y: -28 }}
          animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: -28 }}
          transition={{ duration: 1.0, delay: 3.1, ease: EASE_LUXURY }}
          className="absolute right-0 sm:right-4 md:right-8 -top-4 sm:top-0 z-10 flex items-start gap-1"
        >
          <motion.div
            animate={{ rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "top center" }}
          >
            <ChineseKnotTassel />
          </motion.div>
          <div className="hidden md:block -ml-4 mt-2">
            <PaperCutButterflies />
          </div>
        </motion.div>

        {/* ELEMENT 3 (Bottom-Left): Red Paper-Cut Cranes & Auspicious Clouds */}
        <motion.div
          initial={{ opacity: 0, x: -20, y: 18 }}
          animate={
            opened
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: -20, y: 18 }
          }
          transition={{ duration: 1.0, delay: 3.4, ease: EASE_LUXURY }}
          className="absolute -left-2 sm:left-2 md:left-6 bottom-20 sm:bottom-16 z-30 pointer-events-none"
        >
          <PaperCutCranes />
        </motion.div>

        {/* ELEMENT 4 (Bottom-Right): Burgundy Plum Blossom & Paper Fan Card */}
        <motion.div
          initial={{ opacity: 0, x: 24, y: 18, rotate: 10 }}
          animate={
            opened
              ? { opacity: 1, x: 0, y: 0, rotate: 5 }
              : { opacity: 0, x: 24, y: 18, rotate: 10 }
          }
          transition={{ duration: 1.0, delay: 3.7, ease: EASE_LUXURY }}
          className="hidden sm:block absolute right-2 md:right-8 bottom-16 md:bottom-12 z-10"
        >
          <PlumFanCard />
        </motion.div>

        {/* CORE STEP 1: Burgundy East-Asian Photobooth (Slow Photo Strip Drop) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={
            opened
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 18, scale: 0.96 }
          }
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_LUXURY }}
          className="relative z-20 w-64 sm:w-72 md:w-80 bg-[#4A141D] p-3.5 sm:p-4 shadow-[0_26px_54px_-14px_rgba(45,10,16,0.48)] border border-[#D9C3A3]/30"
        >
          {/* Top booth lintel / print slot with subtle Song Hỷ crest */}
          <div className="relative z-20 mx-auto mb-1.5 flex flex-col items-center">
            <span className="mb-1 text-[10px] tracking-[0.28em] text-[#D9C3A3]/85">
              囍 · K &amp; Đ · 囍
            </span>
            <div className="h-2.5 w-full bg-[#3A0E15] shadow-sm flex items-center justify-center">
              <div className="h-1 w-24 sm:w-28 rounded-full bg-[#1C0508]" />
            </div>
          </div>

          {/* Recessed Booth Interior */}
          <div
            className="relative h-84 sm:h-[23rem] w-full overflow-hidden flex flex-col items-center justify-between pt-0 pb-0"
            style={{
              background:
                "linear-gradient(180deg, #2B090F 0%, #3F1017 48%, #4F1620 100%)",
              boxShadow: "inset 0 12px 24px rgba(15, 2, 4, 0.7)",
            }}
          >
            {/* 3-Photo Strip Printing Out & Dropping SLOWLY */}
            <motion.div
              initial={{
                y: -150,
                clipPath: "inset(0 0 100% 0)",
                rotate: 0,
              }}
              animate={
                opened
                  ? {
                      y: [-150, 2, 14],
                      clipPath: [
                        "inset(0 0 100% 0)",
                        "inset(0 0 0% 0)",
                        "inset(0 0 0% 0)",
                      ],
                      rotate: [0, 0, -1.5],
                    }
                  : {
                      y: -150,
                      clipPath: "inset(0 0 100% 0)",
                      rotate: 0,
                    }
              }
              transition={{
                duration: 5.4,
                delay: 0.45,
                times: [0, 0.72, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-24 sm:w-28 bg-[#FAF6EC] p-1.5 pb-2.5 shadow-[0_14px_28px_rgba(12,2,4,0.65)]"
            >
              <div className="space-y-1.5">
                {PHOTOBOOTH_PHOTOS.map((photo) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    onClick={() => onPhotoClick(photo.src)}
                    className="h-20 sm:h-22 w-full object-cover sepia-[0.12] cursor-zoom-in transition-transform duration-300 hover:scale-[1.03]"
                  />
                ))}
              </div>
              <p className="mt-1.5 text-center font-script text-sm sm:text-base text-[#4C1720]">
                K &amp; Đ
              </p>
            </motion.div>

            {/* Perspective Checkered Floor */}
            <div
              className="relative h-10 sm:h-12 w-full shrink-0"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #EAE3D2 25%, transparent 25%), linear-gradient(-45deg, #EAE3D2 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #EAE3D2 75%), linear-gradient(-45deg, transparent 75%, #EAE3D2 75%)",
                backgroundSize: "24px 24px",
                backgroundPosition: "0 0, 0 12px, 12px -12px, -12px 0px",
                backgroundColor: "#4A141D",
                transform: "perspective(180px) rotateX(45deg)",
                transformOrigin: "bottom",
              }}
            />
          </div>
        </motion.div>

        {/* Title & Save The Date Caption below Photobooth */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 2.2, ease: EASE_LUXURY }}
          className="relative z-20 mt-6 sm:mt-8 text-center text-[#4C1720]"
        >
          <p className="font-script text-4xl sm:text-5xl">Save The Date</p>
          <p className="mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#6A2530]/85">
            · Lễ Thành Hôn ·
          </p>
          <p className="mt-1.5 font-serif-display text-lg sm:text-xl uppercase tracking-[0.22em] text-[#4C1720]">
            Kim Anh &amp; Thành Đạt
          </p>
          <p className="mt-1 text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#6A2530]/75">
            24 · 12 · 2026 · Vĩnh Phúc
          </p>
        </motion.div>
      </div>

      {/* Subtle scroll prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={opened ? { opacity: 0.7 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 3.6 }}
        className="relative z-20 text-center text-[10px] uppercase tracking-[0.28em] text-[#6A2530]"
      >
        Cuộn xuống để xem concept board &amp; gửi lời chúc
      </motion.div>
    </section>
  );
}
