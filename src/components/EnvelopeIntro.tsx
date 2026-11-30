"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface EnvelopeIntroProps {
  isOpen: boolean;
  onOpen: () => void;
  salutation?: string;
  guestName?: string;
}

type IntroStage =
  | "closed"
  | "save-the-date"
  | "couple-photo"
  | "date-screen"
  | "monogram-screen";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GRAIN_BACKGROUND_IMAGE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function CallaLilyWaxSeal() {
  return (
    <img
      src="/images/wax-seal.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 object-contain drop-shadow-[0_18px_28px_rgba(12,13,8,0.72)]"
    />
  );
}

function OrnateCrestFrame() {
  return (
    <svg
      viewBox="0 0 260 360"
      className="h-64 w-48 sm:h-80 sm:w-60 md:h-[22rem] md:w-[16.5rem] drop-shadow-[0_4px_20px_rgba(12,14,9,0.55)]"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#F3EFE4"
        strokeOpacity="0.88"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer scalloped baroque oval */}
        <path
          d="M130 18
             C146 18, 152 32, 166 36
             C182 40, 198 32, 206 46
             C214 60, 206 76, 218 88
             C230 100, 244 106, 240 124
             C236 140, 224 148, 228 164
             C232 180, 244 188, 238 206
             C232 224, 218 228, 214 246
             C210 262, 220 278, 208 292
             C196 306, 178 298, 166 310
             C154 322, 146 342, 130 342
             C114 342, 106 322, 94 310
             C82 298, 64 306, 52 292
             C40 278, 50 262, 46 246
             C42 228, 28 224, 22 206
             C16 188, 28 180, 32 164
             C36 148, 24 140, 20 124
             C16 106, 30 100, 42 88
             C54 76, 46 60, 54 46
             C62 32, 78 40, 94 36
             C108 32, 114 18, 130 18 Z"
          strokeWidth="2.4"
        />

        {/* Inner delicate oval */}
        <ellipse
          cx="130"
          cy="180"
          rx="84"
          ry="136"
          strokeWidth="1.15"
          strokeOpacity="0.65"
        />

        {/* Top & bottom acanthus flourishes */}
        <path
          d="M114 24 C122 10, 138 10, 146 24 M118 336 C124 350, 136 350, 142 336"
          strokeWidth="1.6"
        />
        {/* Side scroll curls */}
        <path
          d="M28 158 C14 166, 14 194, 28 202 M232 158 C246 166, 246 194, 232 202"
          strokeWidth="1.6"
        />
        {/* Corner spiral accents */}
        <path
          d="M64 46 C54 36, 44 46, 52 56 M196 46 C206 36, 216 46, 208 56 M64 314 C54 324, 44 314, 52 304 M196 314 C206 324, 216 314, 208 304"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

export function EnvelopeIntro({
  isOpen,
  onOpen,
  salutation = "Trân trọng kính mời",
  guestName,
}: EnvelopeIntroProps) {
  const [stage, setStage] = useState<IntroStage>("closed");

  useEffect(() => {
    if (isOpen || stage === "closed") return;

    const durations: Record<Exclude<IntroStage, "closed">, number> = {
      "save-the-date": 2700,
      "couple-photo": 2800,
      "date-screen": 2800,
      "monogram-screen": 3200,
    };

    const timer = window.setTimeout(() => {
      if (stage === "save-the-date") {
        setStage("couple-photo");
      } else if (stage === "couple-photo") {
        setStage("date-screen");
      } else if (stage === "date-screen") {
        setStage("monogram-screen");
      } else if (stage === "monogram-screen") {
        onOpen();
      }
    }, durations[stage]);

    return () => window.clearTimeout(timer);
  }, [stage, isOpen, onOpen]);

  function handleSealClick() {
    if (stage === "closed") {
      setStage("save-the-date");
    }
  }

  function handleAdvanceStage() {
    if (stage === "save-the-date") {
      setStage("couple-photo");
    } else if (stage === "couple-photo") {
      setStage("date-screen");
    } else if (stage === "date-screen") {
      setStage("monogram-screen");
    } else if (stage === "monogram-screen") {
      onOpen();
    }
  }

  const envelopeOpened = stage !== "closed";

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-overlay"
          className="fixed inset-0 z-50 overflow-hidden select-none bg-[#232619]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: EASE_LUXURY },
          }}
        >
          {/* ========================================================== */}
          {/* STAGE CONTENT LAYERS (revealed after envelope opens)        */}
          {/* ========================================================== */}
          <div
            onClick={envelopeOpened ? handleAdvanceStage : undefined}
            className={`absolute inset-0 ${
              envelopeOpened ? "cursor-pointer" : ""
            }`}
          >
            <AnimatePresence mode="wait">
              {/* STAGE 2: Save THE Date + Calla Lily oil painting */}
              {stage === "save-the-date" && (
                <motion.div
                  key="stage-save-the-date"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE_LUXURY } }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.img
                    src="/images/calla-lily-bg.jpg"
                    alt="Hoa loa kèn trên nền xanh rêu cổ điển"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.6, ease: EASE_LUXURY }}
                    className="absolute inset-0 h-full w-full object-cover object-center sepia-[0.14] saturate-[0.82] contrast-[0.94] brightness-[0.88]"
                  />

                  {/* Subtle vintage film-grain texture */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at center, rgba(24, 28, 18, 0.34) 0%, rgba(18, 21, 14, 0.56) 100%)",
                    }}
                  />

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.0, delay: 0.35 }}
                    className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#F3EFE4]/20"
                  />

                  <div className="relative z-10 flex w-full flex-col items-center justify-center px-6 text-center">
                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -18,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.92,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.3,
                        ease: EASE_LUXURY,
                      }}
                      className="font-script text-[4.5rem] sm:text-[6rem] md:text-[7.25rem] leading-[0.85] text-[#F3EFE4] drop-shadow-[0_4px_24px_rgba(12,14,9,0.55)]"
                    >
                      Save
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -14,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.65,
                        ease: EASE_LUXURY,
                      }}
                      className="my-2 sm:my-3 pl-[0.26em] font-serif-display text-2xl sm:text-3xl md:text-4xl uppercase tracking-[0.26em] text-[#FAF8F2] font-normal drop-shadow-[0_2px_16px_rgba(12,14,9,0.55)]"
                    >
                      THE
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -18,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.92,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 1.0,
                        ease: EASE_LUXURY,
                      }}
                      className="font-script text-[4.5rem] sm:text-[6rem] md:text-[7.25rem] leading-[0.88] text-[#F3EFE4] drop-shadow-[0_4px_24px_rgba(12,14,9,0.55)]"
                    >
                      Date
                    </motion.span>
                  </div>
                </motion.div>
              )}

              {/* STAGE 3: Couple Photo + Names (Đỗ Thành Đạt & Thành Đạt) */}
              {stage === "couple-photo" && (
                <motion.div
                  key="stage-couple-photo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE_LUXURY } }}
                  transition={{ duration: 0.85, ease: EASE_LUXURY }}
                  className="absolute inset-0 flex flex-col items-center justify-start pt-14 sm:pt-16 md:pt-20"
                >
                  <motion.img
                    src="/images/landscapes/HAJJ8254(1) copy.jpg"
                    alt="Đỗ Thành Đạt & Thành Đạt"
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 3.0, ease: EASE_LUXURY }}
                    className="absolute inset-0 h-full w-full object-cover object-[center_35%] sepia-[0.18] contrast-[0.95] brightness-[0.82]"
                  />

                  {/* Warm dark olive-sepia vignette so script names stand out */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(28, 30, 19, 0.84) 0%, rgba(28, 30, 19, 0.48) 38%, rgba(28, 30, 19, 0.14) 68%, rgba(22, 24, 15, 0.62) 100%)",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
                    style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                  />

                  <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#F3EFE4]/15" />

                  <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -16,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.94,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.25,
                        ease: EASE_LUXURY,
                      }}
                      className="font-script text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-[#F3EFE4] drop-shadow-[0_4px_20px_rgba(12,14,9,0.6)]"
                    >
                      Đỗ Thành Đạt
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -12,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.85,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.75,
                        delay: 0.55,
                        ease: EASE_LUXURY,
                      }}
                      className="my-1 font-script text-3xl sm:text-4xl md:text-5xl leading-none text-[#F3EFE4]/90 drop-shadow-[0_4px_16px_rgba(12,14,9,0.55)]"
                    >
                      &amp;
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -16,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.94,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.85,
                        ease: EASE_LUXURY,
                      }}
                      className="font-script text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-[#F3EFE4] drop-shadow-[0_4px_20px_rgba(12,14,9,0.6)]"
                    >
                      Thành Đạt
                    </motion.span>
                  </div>
                </motion.div>
              )}

              {/* STAGE 4: Stacked Date (24 / 12 / 26) + Location */}
              {stage === "date-screen" && (
                <motion.div
                  key="stage-date-screen"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE_LUXURY } }}
                  transition={{ duration: 0.85, ease: EASE_LUXURY }}
                  className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, #474734 0%, #373726 55%, #28291C 100%)",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.2] mix-blend-overlay"
                    style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                  />

                  <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#F3EFE4]/15" />

                  <div className="relative z-10 flex w-full flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10">
                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -18,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.92,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.25,
                        ease: EASE_LUXURY,
                      }}
                      className="font-serif-display italic text-6xl sm:text-7xl md:text-8xl font-normal tracking-[0.06em] text-[#F3EFE4]"
                    >
                      24
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -18,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.92,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.58,
                        ease: EASE_LUXURY,
                      }}
                      className="font-serif-display italic text-6xl sm:text-7xl md:text-8xl font-normal tracking-[0.06em] text-[#F3EFE4]"
                    >
                      12
                    </motion.span>

                    <motion.span
                      initial={{
                        opacity: 0,
                        y: -18,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.92,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.9,
                        ease: EASE_LUXURY,
                      }}
                      className="font-serif-display italic text-6xl sm:text-7xl md:text-8xl font-normal tracking-[0.06em] text-[#F3EFE4]"
                    >
                      26
                    </motion.span>

                    <motion.p
                      initial={{
                        opacity: 0,
                        y: -10,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.8,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.75,
                        delay: 1.25,
                        ease: EASE_LUXURY,
                      }}
                      className="mt-2 font-serif-display italic text-sm sm:text-base tracking-[0.14em] text-[#F3EFE4]"
                    >
                      Vĩnh Phúc, Việt Nam
                    </motion.p>
                  </div>
                </motion.div>
              )}

              {/* STAGE 5: Ornate Crest + Intertwined Monogram (K & Đ) */}
              {stage === "monogram-screen" && (
                <motion.div
                  key="stage-monogram-screen"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.65, ease: EASE_LUXURY } }}
                  transition={{ duration: 0.85, ease: EASE_LUXURY }}
                  className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                >
                  <motion.img
                    src="/images/calla-lily-bg.jpg"
                    alt="Hoa loa kèn trên nền xanh rêu cổ điển"
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 3.0, ease: EASE_LUXURY }}
                    className="absolute inset-0 h-full w-full object-cover object-center sepia-[0.14] saturate-[0.82] contrast-[0.94] brightness-[0.88]"
                  />

                  {/* Subtle vintage film-grain texture */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at center, rgba(24, 28, 18, 0.36) 0%, rgba(18, 21, 14, 0.58) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-10 border border-[#F3EFE4]/20" />

                  <div className="relative z-10 flex flex-col items-center justify-center">
                    {/* Ornate crest frame — top-to-bottom opacity reveal */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: -16,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.95,
                        delay: 0.2,
                        ease: EASE_LUXURY,
                      }}
                      className="relative flex items-center justify-center"
                    >
                      <OrnateCrestFrame />

                      {/* Intertwined K & Đ monogram inside crest */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: -14,
                          clipPath: "inset(0 0 100% 0)",
                        }}
                        animate={{
                          opacity: 0.96,
                          y: 0,
                          clipPath: "inset(0 0 0% 0)",
                        }}
                        transition={{
                          duration: 0.9,
                          delay: 0.65,
                          ease: EASE_LUXURY,
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="relative flex items-center justify-center font-script text-[#F3EFE4] drop-shadow-[0_4px_20px_rgba(12,14,9,0.65)]">
                          <span className="text-[4.25rem] sm:text-[5.25rem] md:text-[6rem] leading-none -translate-x-2 -translate-y-3">
                            Đ
                          </span>
                          <span className="text-[4.25rem] sm:text-[5.25rem] md:text-[6rem] leading-none translate-x-2 translate-y-4">
                            T
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Bottom invitation note — top-to-bottom opacity reveal */}
                    <motion.p
                      initial={{
                        opacity: 0,
                        y: -10,
                        clipPath: "inset(0 0 100% 0)",
                      }}
                      animate={{
                        opacity: 0.88,
                        y: 0,
                        clipPath: "inset(0 0 0% 0)",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 1.1,
                        ease: EASE_LUXURY,
                      }}
                      className="mt-6 sm:mt-8 font-serif-display italic text-sm sm:text-base tracking-[0.06em] text-[#F3EFE4] drop-shadow-[0_2px_12px_rgba(12,14,9,0.6)]"
                    >
                      We can&apos;t wait to celebrate with you!
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtle skip / tap hint at bottom during reveal stages */}
            {envelopeOpened && (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#F3EFE4]/75 hover:text-[#FAF8F2] transition-colors cursor-pointer"
              >
                Bỏ qua · Xem thiệp
              </motion.button>
            )}
          </div>

          {/* ========================================================== */}
          {/* ENVELOPE LAYER (Olive-moss paper + V-flap + Wax Seal)       */}
          {/* ========================================================== */}
          <div
            className={`absolute inset-0 z-20 ${
              envelopeOpened ? "pointer-events-none" : ""
            }`}
          >
            {/* Bottom Envelope Body (full coverage, no gap) */}
            <motion.div
              initial={{ y: 0, opacity: 1 }}
              animate={
                envelopeOpened
                  ? { y: "102%", opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 1.15, ease: EASE_LUXURY }}
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, #55503C 0%, #484433 58%, #3B3729 100%)",
              }}
            >
              {/* Subtle lower-side fold shading for paper depth */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(18,19,12,0.14) 0%, transparent 45%), linear-gradient(225deg, rgba(18,19,12,0.14) 0%, transparent 45%)",
                }}
              />

              {/* Matte paper grain on envelope body */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
                style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
              />

              <div className="absolute inset-x-0 bottom-7 sm:bottom-10 px-6 text-center">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#F3EFE4]/65">
                  {salutation}
                </p>
                {guestName && (
                  <p className="mt-1.5 font-serif-display text-xl sm:text-2xl text-[#FAF8F2]/95 font-normal tracking-[0.03em]">
                    {guestName}
                  </p>
                )}
                <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#F3EFE4]/50">
                  Chạm vào dấu sáp để mở thiệp
                </p>
              </div>
            </motion.div>

            {/* Top Envelope V-Flap with soft 3D drop-shadow onto bottom paper */}
            <motion.div
              initial={{ y: 0, opacity: 1 }}
              animate={
                envelopeOpened
                  ? { y: "-102%", opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 1.15, ease: EASE_LUXURY }}
              className="pointer-events-none absolute inset-0"
              style={{
                filter:
                  "drop-shadow(0 16px 24px rgba(10, 11, 7, 0.62)) drop-shadow(0 4px 8px rgba(10, 11, 7, 0.36))",
              }}
            >
              <div
                className="relative h-full w-full"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 42%, 50% 57%, 0 42%)",
                  background:
                    "radial-gradient(circle at 50% 42%, #5A5440 0%, #4C4736 62%, #3E3A2B 100%)",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
                  style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
                />
              </div>
            </motion.div>

            {/* Center Ivory Calla Lily Wax Seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                envelopeOpened
                  ? { opacity: 0, scale: 0.82, y: -24 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{
                duration: envelopeOpened ? 0.55 : 0.85,
                ease: EASE_LUXURY,
              }}
              className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 z-30"
            >
              <button
                type="button"
                onClick={handleSealClick}
                aria-label="Mở thiệp cưới"
                className="group relative flex items-center justify-center rounded-full p-2 transition-transform duration-500 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
              >
                <CallaLilyWaxSeal />
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
