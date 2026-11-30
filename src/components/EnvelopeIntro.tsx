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

type IntroStage = "closed" | "photobooth";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GRAIN_BACKGROUND_IMAGE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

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

function CallaLilyWaxSeal() {
  return (
    <img
      src="/images/wax-seal.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 object-contain drop-shadow-[0_18px_28px_rgba(18,4,6,0.75)]"
    />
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

    const timer = window.setTimeout(() => {
      onOpen();
    }, 4800);

    return () => window.clearTimeout(timer);
  }, [stage, isOpen, onOpen]);

  function handleSealClick() {
    if (stage === "closed") {
      onStart?.();
      setStage("photobooth");
    }
  }

  function handleAdvanceStage() {
    if (stage === "photobooth") {
      onOpen();
    }
  }

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-overlay"
          className="fixed inset-0 z-50 overflow-hidden select-none bg-[#EAE3D2]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: EASE_LUXURY },
          }}
        >
          {/* Vintage paper grain on cream backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-multiply"
            style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
          />

          {/* ========================================================== */}
          {/* STAGE 2: Burgundy Photobooth (3-photo strip print & drop)  */}
          {/* ========================================================== */}
          <AnimatePresence mode="wait">
            {stage === "photobooth" && (
              <motion.div
                key="stage-photobooth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.65, ease: EASE_LUXURY },
                }}
                transition={{ duration: 0.7, ease: EASE_LUXURY }}
                onClick={handleAdvanceStage}
                className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 cursor-pointer"
              >
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: EASE_LUXURY }}
                  className="text-center"
                >
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#6A2530]/80">
                    · Thiệp Báo Hỷ ·
                  </p>
                  <h2 className="mt-1.5 font-script text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-[#4C1720] font-normal">
                    Kim Anh &amp; Thành Đạt
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#6A2530]/85">
                    24 · 12 · 2026 · Vĩnh Phúc
                  </p>
                </motion.div>

                {/* 3D Burgundy Photobooth */}
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: EASE_LUXURY }}
                  className="relative mt-6 sm:mt-8 w-64 sm:w-76 md:w-80 bg-[#4A141D] p-3.5 sm:p-4 shadow-[0_24px_48px_-14px_rgba(45,10,16,0.45)]"
                >
                  {/* Top booth lintel / print slot */}
                  <div className="relative z-20 mx-auto mb-1 h-2.5 w-full bg-[#3A0E15] shadow-sm flex items-center justify-center">
                    <div className="h-1 w-24 sm:w-28 rounded-full bg-[#1C0508]" />
                  </div>

                  {/* Recessed Booth Interior */}
                  <div
                    className="relative h-88 sm:h-[24.5rem] w-full overflow-hidden flex flex-col items-center justify-between pt-0 pb-0"
                    style={{
                      background:
                        "linear-gradient(180deg, #2B090F 0%, #3F1017 48%, #4F1620 100%)",
                      boxShadow: "inset 0 12px 24px rgba(15, 2, 4, 0.7)",
                    }}
                  >
                    {/* 3-Photo Strip Printing Out & Dropping Gently (slower) */}
                    <motion.div
                      initial={{
                        y: -140,
                        clipPath: "inset(0 0 100% 0)",
                        rotate: 0,
                      }}
                      animate={{
                        y: [-140, 4, 16],
                        clipPath: [
                          "inset(0 0 100% 0)",
                          "inset(0 0 0% 0)",
                          "inset(0 0 0% 0)",
                        ],
                        rotate: [0, 0, -1.5],
                      }}
                      transition={{
                        duration: 3.4,
                        delay: 0.45,
                        times: [0, 0.68, 1],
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
                            className="h-20 sm:h-22 w-full object-cover sepia-[0.12]"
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

                <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-[#6A2530]/60">
                  Chạm để xem thiệp
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ========================================================== */}
          {/* STAGE 1: Full-Screen Burgundy Envelope + Wax Seal          */}
          {/* ========================================================== */}
          <AnimatePresence>
            {stage === "closed" && (
              <motion.div
                key="full-envelope"
                initial={{ opacity: 1, scale: 1 }}
                exit={{
                  scale: 0.45,
                  opacity: 0,
                  transition: { duration: 0.75, ease: EASE_LUXURY },
                }}
                className="absolute inset-0 z-20"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, #551B24 0%, #46151C 58%, #340E13 100%)",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(24,5,8,0.22) 0%, transparent 45%), linear-gradient(225deg, rgba(24,5,8,0.22) 0%, transparent 45%)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay"
                    style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                  />

                  <div className="absolute inset-x-0 bottom-8 sm:bottom-12 px-6 text-center">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#F5EFE4]/70">
                      {salutation}
                    </p>
                    {guestName && (
                      <p className="mt-1.5 font-serif-display text-xl sm:text-2xl text-[#FAF6EC]/95 font-normal tracking-[0.04em]">
                        {guestName}
                      </p>
                    )}
                    <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#F5EFE4]/55">
                      Chạm vào dấu sáp để mở thiệp
                    </p>
                  </div>
                </div>

                {/* Top Envelope V-Flap */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    filter:
                      "drop-shadow(0 16px 26px rgba(18, 4, 6, 0.7)) drop-shadow(0 4px 10px rgba(18, 4, 6, 0.45))",
                  }}
                >
                  <div
                    className="relative h-full w-full"
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% 42%, 50% 57%, 0 42%)",
                      background:
                        "radial-gradient(circle at 50% 42%, #5D1F29 0%, #4C1720 62%, #3A1016 100%)",
                    }}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.26] mix-blend-overlay"
                      style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                    />

                    <div className="absolute inset-x-0 top-[16%] sm:top-[18%] px-6 text-center">
                      <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#F5EFE4]/70">
                        Thiệp Báo Hỷ
                      </p>
                      <p className="mt-2 sm:mt-3 font-script text-4xl sm:text-5xl md:text-6xl text-[#F5EFE4] drop-shadow-[0_2px_12px_rgba(24,5,8,0.55)]">
                        Kim Anh &amp; Thành Đạt
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center Round Ivory Calla Lily Wax Seal */}
                <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-30">
                  <button
                    type="button"
                    onClick={handleSealClick}
                    aria-label="Mở thiệp cưới"
                    className="group relative flex items-center justify-center rounded-full p-2 transition-transform duration-500 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
                  >
                    <CallaLilyWaxSeal />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
