"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface EnvelopeIntroProps {
  isOpen: boolean;
  onOpen: () => void;
  onStart?: () => void;
  salutation?: string;
  guestName?: string;
}

type IntroStage = "closed" | "cats" | "title";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GRAIN_BACKGROUND_IMAGE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function LaceBambooFan({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative flex h-[86svh] w-[49svh] sm:h-[82svh] sm:w-[46.5svh] md:h-[78svh] md:w-[44svh] max-h-[760px] max-w-[430px] items-center justify-center">
      <img
        src="/images/lace-fan.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`h-[49svh] w-[86svh] sm:h-[46.5svh] sm:w-[82svh] md:h-[44svh] md:w-[78svh] max-h-[430px] max-w-[760px] shrink-0 object-contain drop-shadow-[0_18px_36px_rgba(38,4,10,0.42)] ${
          side === "left" ? "rotate-90" : "-rotate-90 -scale-x-100"
        }`}
      />
    </div>
  );
}

function CreamPlumBranchTopLeft() {
  return (
    <img
      src="/images/plum-branch.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="pointer-events-none h-44 w-auto sm:h-56 md:h-64 object-contain drop-shadow-[0_10px_18px_rgba(24,6,8,0.42)]"
    />
  );
}

function CreamPlumClusterBottomRight() {
  return (
    <img
      src="/images/plum-cluster.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="pointer-events-none h-44 w-auto sm:h-56 md:h-64 object-contain drop-shadow-[0_10px_18px_rgba(24,6,8,0.42)]"
    />
  );
}

function HeartSongHyEmblem() {
  return (
    <svg
      viewBox="0 0 260 240"
      aria-hidden="true"
      className="pointer-events-none h-[290px] w-[315px] sm:h-[380px] sm:w-[415px] md:h-[440px] md:w-[480px] lg:h-[480px] lg:w-[520px] opacity-90"
    >
      <defs>
        <clipPath id="heart-song-hy-clip">
          <path d="M 130 226 C 130 226, 16 154, 16 74 C 16 32, 48 10, 82 10 C 106 10, 122 24, 130 38 C 138 24, 154 10, 178 10 C 212 10, 244 32, 244 74 C 244 154, 130 226, 130 226 Z" />
        </clipPath>
      </defs>
      {/* Double Happiness (囍) sculpted inside heart silhouette */}
      <g clipPath="url(#heart-song-hy-clip)" fill="#84303B">
        {/* Left & Right vertical pillars */}
        <rect x="64" y="6" width="22" height="224" />
        <rect x="174" y="6" width="22" height="224" />
        {/* Top crossbars */}
        <rect x="20" y="24" width="96" height="20" />
        <rect x="144" y="24" width="96" height="20" />
        {/* Second crossbars */}
        <rect x="28" y="60" width="88" height="18" />
        <rect x="144" y="60" width="88" height="18" />
        {/* Middle bridge */}
        <rect x="12" y="94" width="236" height="20" />
        {/* Upper mouth squares (口) */}
        <path
          fillRule="evenodd"
          d="M 28 126 H 116 V 162 H 28 Z M 48 138 V 150 H 96 V 138 Z"
        />
        <path
          fillRule="evenodd"
          d="M 144 126 H 232 V 162 H 144 Z M 164 138 V 150 H 212 V 138 Z"
        />
        {/* Lower mouth squares (口) */}
        <path
          fillRule="evenodd"
          d="M 28 174 H 116 V 222 H 28 Z M 48 188 V 208 H 96 V 188 Z"
        />
        <path
          fillRule="evenodd"
          d="M 144 174 H 232 V 222 H 144 Z M 164 188 V 208 H 212 V 188 Z"
        />
      </g>
    </svg>
  );
}

export function EnvelopeIntro({
  isOpen,
  onOpen,
  onStart,
  salutation = "Trân trọng kính mời",
  guestName,
}: EnvelopeIntroProps) {
  const [stage, setStage] = useState<IntroStage>("closed");

  useEffect(() => {
    if (isOpen || stage === "closed") return;

    if (stage === "cats") {
      const timer = window.setTimeout(() => {
        setStage("title");
      }, 3200);
      return () => window.clearTimeout(timer);
    }

    if (stage === "title") {
      const timer = window.setTimeout(() => {
        onOpen();
      }, 3600);
      return () => window.clearTimeout(timer);
    }
  }, [stage, isOpen, onOpen]);

  function handleOverlayClick() {
    if (stage === "closed") {
      onStart?.();
      setStage("cats");
    } else if (stage === "cats") {
      setStage("title");
    } else {
      onOpen();
    }
  }

  const fansOpened = stage !== "closed";

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="fan-intro-overlay"
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden select-none bg-[#F3F1EC] px-4 cursor-pointer"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: EASE_LUXURY },
          }}
        >
          {/* ========================================================== */}
          {/* STAGE 1 & 2: Fans & Song Hy Cats on Cream Paper            */}
          {/* ========================================================== */}
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Textured cream-white paper grain */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-multiply"
              style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
            />

            {/* Revealed Center: Full-screen 2 Cats GIF (seamless background) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={
                fansOpened
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.85, delay: 0.2, ease: EASE_LUXURY }}
              className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center bg-[#F3F1EC]"
            >
              <img
                src="/images/Kim Anh (1).gif"
                alt="Hai chú mèo nâng chữ Song Hỷ"
                draggable={false}
                className="h-full w-full object-cover sm:w-auto sm:max-w-full sm:object-contain brightness-[1.09] contrast-[1.05] mix-blend-multiply sm:[mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]"
              />
            </motion.div>

            {/* Top-Left Cream Plum Blossom Branch */}
            <motion.div
              animate={
                fansOpened
                  ? { x: -32, y: -22, opacity: 0.65 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 1.0, ease: EASE_LUXURY }}
              className="pointer-events-none fixed -left-5 -top-5 sm:-left-7 sm:-top-7 z-40"
            >
              <CreamPlumBranchTopLeft />
            </motion.div>

            {/* Bottom-Right Cream Plum Blossom Cluster */}
            <motion.div
              animate={
                fansOpened
                  ? { x: 32, y: 22, opacity: 0.65 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 1.0, ease: EASE_LUXURY }}
              className="pointer-events-none fixed -right-5 -bottom-5 sm:-right-7 sm:-bottom-7 z-40"
            >
              <CreamPlumClusterBottomRight />
            </motion.div>

            {/* Guest Salutation (hidden once fans open) */}
            {guestName && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={
                  fansOpened ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }
                }
                transition={{ duration: 0.5, ease: EASE_LUXURY }}
                className="pointer-events-none fixed top-5 inset-x-0 z-40 text-center"
              >
                <span className="inline-block rounded-full bg-[#FAF8F4]/90 px-4 py-1 text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#4C1720] shadow-sm border border-[#7B2834]/15">
                  {salutation} · {guestName}
                </span>
              </motion.div>
            )}

            {/* CENTER STAGE: Real Lace & Bamboo Fans */}
            <div className="relative flex h-full w-full max-w-[920px] items-center justify-center">

              {/* Left Lace & Bamboo Fan */}
              <motion.div
                initial={{ x: "-38%", y: -8, rotate: 4, scale: 1.08 }}
                animate={
                  fansOpened
                    ? { x: "-104%", y: 0, rotate: -12, scale: 0.82 }
                    : { x: "-38%", y: -8, rotate: 4, scale: 1.08 }
                }
                transition={{ duration: 1.15, ease: EASE_LUXURY }}
                className="pointer-events-none absolute z-20 flex items-center justify-center"
              >
                <LaceBambooFan side="left" />
              </motion.div>

              {/* Right Lace & Bamboo Fan (overlapping on top) */}
              <motion.div
                initial={{ x: "38%", y: 8, rotate: -4, scale: 1.08 }}
                animate={
                  fansOpened
                    ? { x: "104%", y: 0, rotate: 12, scale: 0.82 }
                    : { x: "38%", y: 8, rotate: -4, scale: 1.08 }
                }
                transition={{ duration: 1.15, ease: EASE_LUXURY }}
                className="pointer-events-none absolute z-30 flex items-center justify-center"
              >
                <LaceBambooFan side="right" />
              </motion.div>

              {/* Dark moody overlay over closed fans (fades out when opened) */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: fansOpened ? 0 : 1 }}
                transition={{ duration: 0.75, ease: EASE_LUXURY }}
                className="pointer-events-none fixed inset-0 z-[32] bg-[#140306]/40"
              />

              {/* Amoresa Script "Kim Anh & Đạt" overlaid on the closed crimson lace fans */}
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={
                  fansOpened
                    ? { opacity: 0, scale: 0.92 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="pointer-events-none absolute z-35 flex flex-col items-center justify-center text-center -translate-x-5 sm:-translate-x-7"
              >
                <p className="font-amoresa text-[3.375rem] sm:text-[4.125rem] md:text-[5rem] leading-[1.06] text-[#FAF8F4] drop-shadow-[0_3px_12px_rgba(20,2,5,0.7)]">
                  Kim Anh
                  <span className="block text-[2.125rem] sm:text-[2.625rem] my-1">&amp;</span>
                  Thành Đạt
                </p>
              </motion.div>
            </div>

            {/* Bottom Prompt (shown only while fans are closed) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={fansOpened ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.45, ease: EASE_LUXURY }}
              className="pointer-events-none fixed bottom-4 sm:bottom-6 inset-x-0 z-40 text-center"
            >
              <span className="inline-block rounded-full bg-[#FAF8F4]/85 px-4 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#4C1720]/85 shadow-sm">
                Chạm vào quạt để mở thiệp
              </span>
            </motion.div>
          </div>

          {/* ========================================================== */}
          {/* STAGE 3: Burgundy Heart Song Hy + Blasta Script + DateTime */}
          {/* ========================================================== */}
          <AnimatePresence>
            {stage === "title" && (
              <motion.div
                key="stage-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.7, ease: EASE_LUXURY },
                }}
                transition={{ duration: 0.95, ease: EASE_LUXURY }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#5C1A22] px-6 text-[#FAF6EE]"
              >
                {/* Rich textured paper grain & soft radial vignette */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
                  style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 48%, rgba(120, 36, 46, 0.25) 0%, rgba(56, 12, 18, 0.45) 100%)",
                  }}
                />

                {/* Center Heart Song Hy + Staggered Blasta Script Names */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.0, delay: 0.15, ease: EASE_LUXURY }}
                  className="relative z-10 flex items-center justify-center"
                >
                  <HeartSongHyEmblem />

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-visible">
                    <p className="font-blasta text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] leading-[0.9] text-[#FAF6EE] -translate-x-6 sm:-translate-x-10 md:-translate-x-14 -translate-y-2 sm:-translate-y-4 drop-shadow-[0_2px_10px_rgba(28,4,8,0.35)] whitespace-nowrap">
                      Kim Anh
                    </p>
                    <div className="-mt-1 sm:-mt-2 flex items-baseline gap-2.5 sm:gap-4 translate-x-4 sm:translate-x-8 md:translate-x-10 whitespace-nowrap">
                      <span className="font-blasta text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem] leading-none text-[#FAF6EE]/95">
                        và
                      </span>
                      <span className="font-blasta text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] leading-[0.9] text-[#FAF6EE] drop-shadow-[0_2px_10px_rgba(28,4,8,0.35)]">
                        Thành Đạt
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Ceremony Date & Time below */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: EASE_LUXURY }}
                  className="relative z-10 mt-6 sm:mt-8 text-center"
                >
                  <p className="text-xs sm:text-sm uppercase tracking-[0.34em] text-[#FAF6EE]/90">
                    11:00 · 24 · 12 · 2026
                  </p>
                  <p className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#FAF6EE]/65">
                    Thứ Năm · Vĩnh Phúc
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
