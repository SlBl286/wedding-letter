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

type IntroStage = "closed" | "opened";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const GRAIN_BACKGROUND_IMAGE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const FAN_PLEAT_COUNT = 22;
const FAN_START_DEG = -82;
const FAN_END_DEG = 82;
const FAN_PIVOT_X = 22;
const FAN_PIVOT_Y = 180;
const FAN_OUTER_R = 176;
const FAN_INNER_R = 30;

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

function polarPoint(cx: number, cy: number, r: number, deg: number) {
  const rad = degToRad(deg);
  return {
    x: +(cx + r * Math.cos(rad)).toFixed(2),
    y: +(cy + r * Math.sin(rad)).toFixed(2),
  };
}

const FAN_PLEATS = Array.from({ length: FAN_PLEAT_COUNT }, (_, i) => {
  const step = (FAN_END_DEG - FAN_START_DEG) / FAN_PLEAT_COUNT;
  const a0 = FAN_START_DEG + i * step;
  const a1 = a0 + step;

  const p0Out = polarPoint(FAN_PIVOT_X, FAN_PIVOT_Y, FAN_OUTER_R, a0);
  const p1Out = polarPoint(FAN_PIVOT_X, FAN_PIVOT_Y, FAN_OUTER_R, a1);
  const p1In = polarPoint(FAN_PIVOT_X, FAN_PIVOT_Y, FAN_INNER_R, a1);
  const p0In = polarPoint(FAN_PIVOT_X, FAN_PIVOT_Y, FAN_INNER_R, a0);

  const d = `M ${p0In.x} ${p0In.y} L ${p0Out.x} ${p0Out.y} A ${FAN_OUTER_R} ${FAN_OUTER_R} 0 0 1 ${p1Out.x} ${p1Out.y} L ${p1In.x} ${p1In.y} A ${FAN_INNER_R} ${FAN_INNER_R} 0 0 0 ${p0In.x} ${p0In.y} Z`;
  const ribEnd = polarPoint(FAN_PIVOT_X, FAN_PIVOT_Y, FAN_INNER_R + 28, a0);

  return {
    index: i,
    d,
    ribEnd,
    isEven: i % 2 === 0,
  };
});

function FoldingFan({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  const topGuard = polarPoint(
    FAN_PIVOT_X,
    FAN_PIVOT_Y,
    FAN_OUTER_R + 2,
    FAN_START_DEG
  );
  const bottomGuard = polarPoint(
    FAN_PIVOT_X,
    FAN_PIVOT_Y,
    FAN_OUTER_R + 2,
    FAN_END_DEG
  );

  return (
    <svg
      viewBox="0 0 212 360"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_20px_30px_rgba(32,6,10,0.48)] ${
        side === "right" ? "-scale-x-100" : ""
      } ${className}`}
    >
      <defs>
        <radialGradient
          id={`fan-silk-light-${side}`}
          cx="12%"
          cy="50%"
          r="90%"
        >
          <stop offset="0%" stopColor="#2D070C" />
          <stop offset="28%" stopColor="#58111A" />
          <stop offset="72%" stopColor="#6C1823" />
          <stop offset="100%" stopColor="#4F0E17" />
        </radialGradient>
        <radialGradient
          id={`fan-silk-dark-${side}`}
          cx="12%"
          cy="50%"
          r="90%"
        >
          <stop offset="0%" stopColor="#1D0306" />
          <stop offset="30%" stopColor="#3B080F" />
          <stop offset="75%" stopColor="#4B0D15" />
          <stop offset="100%" stopColor="#35070D" />
        </radialGradient>
        <linearGradient
          id={`fan-wood-${side}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#2B060B" />
          <stop offset="50%" stopColor="#4B1018" />
          <stop offset="100%" stopColor="#2A050A" />
        </linearGradient>
      </defs>

      {/* Pleated silk body */}
      <g>
        {FAN_PLEATS.map((pleat) => (
          <path
            key={pleat.index}
            d={pleat.d}
            fill={
              pleat.isEven
                ? `url(#fan-silk-light-${side})`
                : `url(#fan-silk-dark-${side})`
            }
            stroke="rgba(28, 4, 7, 0.45)"
            strokeWidth="0.6"
          />
        ))}
      </g>

      {/* Subtle outer silk rim highlight */}
      <path
        d={`M ${topGuard.x} ${topGuard.y} A ${FAN_OUTER_R} ${FAN_OUTER_R} 0 0 1 ${bottomGuard.x} ${bottomGuard.y}`}
        fill="none"
        stroke="rgba(245, 224, 210, 0.16)"
        strokeWidth="1.2"
      />

      {/* Converging inner bamboo/lacquer ribs */}
      <g>
        {FAN_PLEATS.map((pleat) => (
          <line
            key={`rib-${pleat.index}`}
            x1={FAN_PIVOT_X}
            y1={FAN_PIVOT_Y}
            x2={pleat.ribEnd.x}
            y2={pleat.ribEnd.y}
            stroke="#240509"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.88"
          />
        ))}
      </g>

      {/* Outer guard sticks */}
      <line
        x1={FAN_PIVOT_X}
        y1={FAN_PIVOT_Y}
        x2={topGuard.x}
        y2={topGuard.y}
        stroke={`url(#fan-wood-${side})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1={FAN_PIVOT_X}
        y1={FAN_PIVOT_Y}
        x2={bottomGuard.x}
        y2={bottomGuard.y}
        stroke={`url(#fan-wood-${side})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Pivot rivet & knob */}
      <circle
        cx={FAN_PIVOT_X - 3}
        cy={FAN_PIVOT_Y}
        r="8.5"
        fill="#3A0B12"
        stroke="#1E0307"
        strokeWidth="1.5"
      />
      <circle cx={FAN_PIVOT_X - 3} cy={FAN_PIVOT_Y} r="3.2" fill="#7D2935" />
    </svg>
  );
}

function BlossomCluster({
  cx,
  cy,
  r,
}: {
  cx: number;
  cy: number;
  r: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx={0}
          cy={-r * 0.56}
          rx={r * 0.44}
          ry={r * 0.58}
          fill="#DF9FA6"
          stroke="#8E3B46"
          strokeWidth="0.7"
          opacity="0.92"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx={0} cy={0} r={r * 0.26} fill="#6F1D28" />
    </g>
  );
}

function FloralCorner({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transformClass =
    position === "top-left"
      ? "left-0 top-0"
      : position === "top-right"
      ? "right-0 top-0 -scale-x-100"
      : position === "bottom-left"
      ? "left-0 bottom-0 -scale-y-100"
      : "right-0 bottom-0 -scale-x-100 -scale-y-100";

  return (
    <svg
      viewBox="0 0 240 200"
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 h-32 w-40 sm:h-48 sm:w-56 md:h-56 md:w-64 opacity-90 ${transformClass}`}
    >
      {/* Main sweeping branch */}
      <path
        d="M -10 86 Q 52 68 104 44 T 192 14"
        fill="none"
        stroke="#6B2E36"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Secondary twigs */}
      <path
        d="M 56 64 Q 76 88 102 96"
        fill="none"
        stroke="#6B2E36"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 118 38 Q 140 54 156 72"
        fill="none"
        stroke="#6B2E36"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M 24 76 Q 34 46 54 30"
        fill="none"
        stroke="#6B2E36"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Subtle leaves */}
      <ellipse
        cx={72}
        cy={50}
        rx={6}
        ry={2.6}
        fill="#7E8D68"
        opacity="0.7"
        transform="rotate(-28 72 50)"
      />
      <ellipse
        cx={144}
        cy={48}
        rx={5.5}
        ry={2.4}
        fill="#7E8D68"
        opacity="0.65"
        transform="rotate(35 144 48)"
      />
      {/* Blossoms & buds */}
      <BlossomCluster cx={98} cy={43} r={10.5} />
      <BlossomCluster cx={142} cy={26} r={8.5} />
      <BlossomCluster cx={188} cy={16} r={6.5} />
      <BlossomCluster cx={102} cy={96} r={8.5} />
      <BlossomCluster cx={156} cy={72} r={7.5} />
      <BlossomCluster cx={54} cy={30} r={8} />
      <BlossomCluster cx={38} cy={72} r={7} />
      <circle cx={120} cy={18} r={3.2} fill="#C97C84" />
      <circle cx={170} cy={44} r={3} fill="#C97C84" />
    </svg>
  );
}

function OrnateArchFrame() {
  return (
    <svg
      viewBox="0 0 240 300"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_18px_rgba(76,23,32,0.12)]"
    >
      {/* Outer cusped East-Asian arch */}
      <path
        d="M 14 286 L 14 88 Q 14 56 46 50 Q 64 46 78 28 Q 98 8 120 8 Q 142 8 162 28 Q 176 46 194 50 Q 226 56 226 88 L 226 286 Z"
        fill="#FAF6EC"
        fillOpacity="0.88"
        stroke="#7B2834"
        strokeOpacity="0.72"
        strokeWidth="1.8"
      />
      {/* Inner hairline border */}
      <path
        d="M 21 279 L 21 91 Q 21 63 51 57 Q 69 53 83 35 Q 102 16 120 16 Q 138 16 157 35 Q 171 53 189 57 Q 219 63 219 91 L 219 279 Z"
        fill="none"
        stroke="#7B2834"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Decorative blossom sprig wrapping bottom of arch */}
      <path
        d="M 26 270 Q 70 258 112 276 Q 152 290 198 266"
        fill="none"
        stroke="#6B2E36"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <BlossomCluster cx={58} cy={266} r={7.5} />
      <BlossomCluster cx={116} cy={276} r={9} />
      <BlossomCluster cx={174} cy={272} r={7} />
      {/* Top-right accent blossom */}
      <BlossomCluster cx={178} cy={48} r={6.5} />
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

    const timer = window.setTimeout(() => {
      onOpen();
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [stage, isOpen, onOpen]);

  function handleOverlayClick() {
    if (stage === "closed") {
      onStart?.();
      setStage("opened");
    } else {
      onOpen();
    }
  }

  const fansOpened = stage === "opened";

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="fan-intro-overlay"
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden select-none bg-[#EAE3D2] px-4 cursor-pointer"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: EASE_LUXURY },
          }}
        >
          {/* Vintage paper grain on cream backdrop */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-multiply"
            style={{ backgroundImage: GRAIN_BACKGROUND_IMAGE }}
          />

          {/* Subtle radial warm vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(250, 246, 236, 0.45) 0%, rgba(234, 227, 210, 0) 60%, rgba(106, 37, 48, 0.08) 100%)",
            }}
          />

          {/* Outer Double Border Frame */}
          <div className="pointer-events-none fixed inset-3 sm:inset-5 z-10 border border-[#7B2834]/25">
            <div className="absolute inset-1.5 border border-[#7B2834]/15" />
          </div>

          {/* 4-Corner Floral Frame */}
          <FloralCorner position="top-left" />
          <FloralCorner position="top-right" />
          <FloralCorner position="bottom-left" />
          <FloralCorner position="bottom-right" />

          {/* Top Header: Guest Salutation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_LUXURY }}
            className="relative z-20 mb-2 sm:mb-4 text-center"
          >
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#6A2530]/85">
              · {salutation} ·
            </p>
            {guestName && (
              <p className="mt-1 font-serif-display text-lg sm:text-2xl text-[#4C1720] font-normal tracking-[0.04em]">
                {guestName}
              </p>
            )}
          </motion.div>

          {/* Center Stage: Two Overlapping Fans + Arched Plaque with Song Hy Cats */}
          <div className="relative flex h-[280px] sm:h-[340px] md:h-[385px] w-full max-w-[700px] items-center justify-center">
            {/* Revealed Center Plaque & 2 Cats GIF */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={
                fansOpened
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.86 }
              }
              transition={{ duration: 0.85, delay: 0.22, ease: EASE_LUXURY }}
              className="relative z-10 flex h-[245px] w-[196px] sm:h-[290px] sm:w-[232px] md:h-[325px] md:w-[260px] items-center justify-center p-5"
            >
              <OrnateArchFrame />
              <img
                src="/images/song-hy-cats.gif"
                alt="Hai chú mèo nâng chữ Song Hỷ"
                draggable={false}
                className="relative z-10 h-36 w-36 sm:h-44 sm:w-44 md:h-48 md:w-48 object-contain mix-blend-multiply -mt-2"
              />
            </motion.div>

            {/* Left Folding Fan: balanced overlap when closed, slides outward while rotating */}
            <motion.div
              initial={{ x: "-20%", y: -6, rotate: 10, scale: 1 }}
              animate={
                fansOpened
                  ? { x: "-102%", y: 0, rotate: -8, scale: 0.96 }
                  : { x: "-20%", y: -6, rotate: 10, scale: 1 }
              }
              transition={{ duration: 1.1, ease: EASE_LUXURY }}
              className="pointer-events-none absolute z-20 flex items-center justify-center"
            >
              <FoldingFan
                side="left"
                className="h-[250px] sm:h-[310px] md:h-[355px] w-auto"
              />
            </motion.div>

            {/* Right Folding Fan: balanced overlap on top when closed, slides outward while rotating */}
            <motion.div
              initial={{ x: "20%", y: 6, rotate: -10, scale: 1 }}
              animate={
                fansOpened
                  ? { x: "102%", y: 0, rotate: 8, scale: 0.96 }
                  : { x: "20%", y: 6, rotate: -10, scale: 1 }
              }
              transition={{ duration: 1.1, ease: EASE_LUXURY }}
              className="pointer-events-none absolute z-30 flex items-center justify-center"
            >
              <FoldingFan
                side="right"
                className="h-[250px] sm:h-[310px] md:h-[355px] w-auto"
              />
            </motion.div>
          </div>

          {/* Bride & Groom Names cleanly below the fan stage (never covered) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={
              fansOpened
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.85, delay: 0.35, ease: EASE_LUXURY }}
            className="relative z-20 mt-3 sm:mt-4 text-center"
          >
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#6A2530]/75">
              Cô Dâu &amp; Chú Rể
            </p>
            <h2 className="mt-1 font-script text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-[#4C1720] font-normal">
              Kim Anh &amp; Thành Đạt
            </h2>
            <p className="mt-1.5 text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#6A2530]/80">
              24 · 12 · 2026
            </p>
          </motion.div>

          {/* Bottom Prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_LUXURY }}
            className="relative z-20 mt-4 sm:mt-5 text-center"
          >
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#6A2530]/65">
              {fansOpened
                ? "Chạm để xem thiệp"
                : "Chạm vào quạt để mở thiệp"}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
