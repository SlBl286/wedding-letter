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

type IntroStage = "closed" | "cats" | "title" | "photobooth";

const PHOTOBOOTH_PHOTOS = [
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

function PrintingFilmStrip() {
  return (
    <div className="flex gap-1 bg-[#FAF6EC] px-1.5 py-2 shadow-[0_18px_36px_rgba(12,2,4,0.55)]">
      <FilmSprockets />
      <div className="flex flex-col gap-1.5 w-20 sm:w-24">
        {PHOTOBOOTH_PHOTOS.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className="h-16 sm:h-20 w-full object-cover"
          />
        ))}
      </div>
      <FilmSprockets />
    </div>
  );
}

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
        className={`h-[49svh] w-[86svh] sm:h-[46.5svh] sm:w-[82svh] md:h-[44svh] md:w-[78svh] max-h-[430px] max-w-[760px] shrink-0 object-contain brightness-[0.82] contrast-[1.06] drop-shadow-[0_18px_36px_rgba(38,4,10,0.42)] ${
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

const SAKURA_PETALS = [
  { left: "4%", size: 12, dur: "8.5s", delay: "-1.2s", drift: "36px", color: "#F4B4C2" },
  { left: "11%", size: 9, dur: "10.2s", delay: "-4.5s", drift: "-28px", color: "#F8CAD4" },
  { left: "18%", size: 14, dur: "9.4s", delay: "-2.8s", drift: "42px", color: "#EE9EB0" },
  { left: "26%", size: 10, dur: "11.0s", delay: "-6.1s", drift: "-34px", color: "#F4B4C2" },
  { left: "33%", size: 13, dur: "8.8s", delay: "-0.7s", drift: "30px", color: "#F8CAD4" },
  { left: "41%", size: 11, dur: "10.6s", delay: "-5.3s", drift: "-40px", color: "#EE9EB0" },
  { left: "49%", size: 15, dur: "9.1s", delay: "-3.4s", drift: "38px", color: "#F4B4C2" },
  { left: "56%", size: 9, dur: "11.5s", delay: "-7.2s", drift: "-26px", color: "#F8CAD4" },
  { left: "63%", size: 13, dur: "8.9s", delay: "-1.9s", drift: "34px", color: "#EE9EB0" },
  { left: "71%", size: 11, dur: "10.1s", delay: "-4.8s", drift: "-38px", color: "#F4B4C2" },
  { left: "78%", size: 14, dur: "9.6s", delay: "-2.3s", drift: "28px", color: "#F8CAD4" },
  { left: "85%", size: 10, dur: "10.8s", delay: "-6.6s", drift: "-32px", color: "#EE9EB0" },
  { left: "92%", size: 12, dur: "9.0s", delay: "-3.1s", drift: "24px", color: "#F4B4C2" },
  { left: "97%", size: 10, dur: "11.2s", delay: "-8.0s", drift: "-30px", color: "#F8CAD4" },
];

function SakuraPetalsOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[42] overflow-hidden"
    >
      {SAKURA_PETALS.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              "--dur": p.dur,
              "--delay": p.delay,
              "--drift": p.drift,
            } as React.CSSProperties
          }
          className="animate-sakura-petal absolute -top-6 drop-shadow-[0_1px_2px_rgba(60,10,20,0.18)]"
        >
          <path
            d="M12 2C15.5 5.5 19 10.5 17.5 15.5C16.3 19.3 13.8 21.2 12 22C10.2 21.2 7.7 19.3 6.5 15.5C5 10.5 8.5 5.5 12 2Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}

function HeartSongHyEmblem() {
  return (
    <img
      src="/images/heart.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="pointer-events-none h-[390px] sm:h-[500px] md:h-[580px] lg:h-[640px] w-auto object-contain opacity-90 select-none"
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
    if (!isOpen) {
      setStage("closed");
    }
  }, [isOpen]);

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
        setStage("photobooth");
      }, 3600);
      return () => window.clearTimeout(timer);
    }

    if (stage === "photobooth") {
      const timer = window.setTimeout(() => {
        onOpen();
      }, 4600);
      return () => window.clearTimeout(timer);
    }
  }, [stage, isOpen, onOpen]);

  function handleOverlayClick() {
    if (stage === "closed") {
      onStart?.();
      setStage("cats");
    } else if (stage === "cats") {
      setStage("title");
    } else if (stage === "title") {
      setStage("photobooth");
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden select-none bg-[#F2ECE1] px-4 cursor-pointer"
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
              className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center bg-[#F2ECE1]"
            >
              <img
                src="/images/Kim Anh (1).gif"
                alt="Hai chú mèo nâng chữ Song Hỷ"
                draggable={false}
                className="h-full w-full object-cover sm:w-auto sm:max-w-full sm:object-contain brightness-[1.09] contrast-[1.05] mix-blend-multiply sm:[mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]"
              />
            </motion.div>

            {/* Welcome text during Cats Stage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={
                fansOpened
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.85, delay: 0.35, ease: EASE_LUXURY }}
              className="pointer-events-none fixed bottom-[20%] sm:bottom-[22%] inset-x-0 z-[36] px-4 text-center"
            >
              <p className="font-serif-display italic text-xl sm:text-3xl text-[#5E1620] tracking-[0.03em] drop-shadow-[0_1px_2px_rgba(242,236,225,0.9)]">
                Chào mừng đến đám cưới của chúng mình!
              </p>
            </motion.div>

            {/* Top-Left Cream Plum Blossom Branch */}
            <motion.div
              animate={
                fansOpened
                  ? { x: "-120%", y: "-120%", opacity: 0 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.95, ease: EASE_LUXURY }}
              className="pointer-events-none fixed -left-5 -top-5 sm:-left-7 sm:-top-7 z-40"
            >
              <CreamPlumBranchTopLeft />
            </motion.div>

            {/* Bottom-Right Cream Plum Blossom Cluster */}
            <motion.div
              animate={
                fansOpened
                  ? { x: "120%", y: "120%", opacity: 0 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.95, ease: EASE_LUXURY }}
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

              {/* Amoresa Script "Kim Anh & Đạt" overlaid on the closed crimson lace fans */}
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={
                  fansOpened
                    ? { opacity: 0, scale: 0.92 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="pointer-events-none absolute z-35 flex flex-col items-center justify-center text-center -translate-x-5 sm:-translate-x-7 -translate-y-10 sm:-translate-y-14 md:-translate-y-16"
              >
                <p className="font-amoresa flex flex-col items-center text-[2.85rem] sm:text-[3.6rem] md:text-[4.25rem] leading-[1.32] text-[#FAF8F4] drop-shadow-[0_3px_12px_rgba(20,2,5,0.7)]">
                  <span className="-translate-x-6 sm:-translate-x-9 whitespace-nowrap">
                    Kim Anh
                  </span>
                  <span className="my-3 sm:my-4 text-[1.85rem] sm:text-[2.35rem] md:text-[2.75rem] leading-none">
                    &amp;
                  </span>
                  <span className="translate-x-6 sm:translate-x-9 whitespace-nowrap">
                    Thành Đạt
                  </span>
                </p>
              </motion.div>
            </div>

            {/* Bottom Prompt (shown only while fans are closed) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={fansOpened ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.45, ease: EASE_LUXURY }}
              className="pointer-events-none fixed bottom-[22%] sm:bottom-[24%] inset-x-0 z-40 text-center"
            >
              <span className="inline-block rounded-full bg-[#FAF8F4]/85 px-4 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#4C1720]/85 shadow-sm">
                Chạm vào quạt để mở thiệp
              </span>
            </motion.div>

            {/* Falling Sakura Petals Overlay */}
            <SakuraPetalsOverlay />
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
                className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#731925] px-6 text-[#FAF6EE]"
              >
                {/* Red paper texture multiplied over deep crimson base */}
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-85 mix-blend-multiply"
                  style={{ backgroundImage: "url('/images/red-bg.webp')" }}
                />
                {/* Deep crimson tint & soft radial vignette */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[#4A0D15]/30"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 48%, rgba(120, 22, 34, 0.12) 0%, rgba(40, 6, 10, 0.45) 100%)",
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

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center -translate-y-4 sm:-translate-y-6 overflow-visible">
                    <p className="font-blasta text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] leading-[1.06] text-[#FAF6EE] -translate-x-6 sm:-translate-x-10 md:-translate-x-14 drop-shadow-[0_2px_10px_rgba(28,4,8,0.35)] whitespace-nowrap">
                      Kim Anh
                    </p>
                    <div className="mt-2 sm:mt-3.5 md:mt-4 flex items-baseline gap-3.5 sm:gap-5 translate-x-4 sm:translate-x-8 md:translate-x-10 whitespace-nowrap">
                      <span className="font-blasta text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem] leading-none text-[#FAF6EE]/95">
                        và
                      </span>
                      <span className="font-blasta text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] leading-[1.06] text-[#FAF6EE] drop-shadow-[0_2px_10px_rgba(28,4,8,0.35)]">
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
                  className="relative z-10 -mt-2 sm:-mt-4 text-center"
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

            {/* ========================================================== */}
            {/* STAGE 4: Photobooth Photo-Strip Printing Intro             */}
            {/* ========================================================== */}
            {stage === "photobooth" && (
              <motion.div
                key="stage-photobooth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.65, ease: EASE_LUXURY },
                }}
                transition={{ duration: 0.75, ease: EASE_LUXURY }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#4A1118] px-6 text-[#F5EFE4]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/concept/background.webp')" }}
                />

                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, ease: EASE_LUXURY }}
                  className="relative z-10 w-64 sm:w-72 bg-[#410E13] p-3.5 sm:p-4 shadow-[0_26px_54px_-14px_rgba(15,2,4,0.75)] border border-[#D9C3A3]/30 will-change-transform"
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
                      <PrintingFilmStrip />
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

                <p className="relative z-10 mt-6 text-[10px] uppercase tracking-[0.28em] text-[#F5EFE4]/65">
                  Chạm để xem thiệp
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
