"use client";

import { motion } from "framer-motion";

interface WeddingAlbumProps {
  onPhotoClick: (src: string) => void;
}

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WeddingAlbum({ onPhotoClick }: WeddingAlbumProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.85, ease: EASE_LUXURY }}
      className="relative bg-[#A39A91] p-3.5 sm:p-5 md:p-6 shadow-[0_28px_60px_-20px_rgba(15,2,4,0.65)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
        {/* LEFT COLUMN: Tall Cover (Panel 1) + Bottom-Left Spread (Panel 4) */}
        <div className="flex flex-col gap-3.5 sm:gap-4">
          {/* PANEL 1: Tall Editorial Wedding Cover */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: EASE_LUXURY }}
            onClick={() => onPhotoClick("/images/portraits/HAJJ9224 copy.webp")}
            className="group relative flex-1 min-h-[420px] sm:min-h-[500px] bg-[#FAF8F4] p-2 sm:p-2.5 shadow-md cursor-zoom-in"
          >
            <div className="relative h-full w-full overflow-hidden bg-[#2A1B18]">
              <img
                src="/images/portraits/HAJJ9224 copy.webp"
                alt="Kim Anh & Thành Đạt — Wedding Cover"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,10,12,0.45) 0%, rgba(20,10,12,0.12) 45%, rgba(20,10,12,0.55) 100%)",
                }}
              />

              {/* Top Editorial Header */}
              <div className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center justify-between text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#FAF8F4]/90">
                <span>Kim Anh &amp; Thành Đạt</span>
                <span>24.12.2026</span>
                <span>Vĩnh Phúc</span>
              </div>

              {/* Center Wedding Typography */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <p className="font-script text-6xl sm:text-7xl text-white/95 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] leading-none">
                  Wedding
                </p>
                <p className="mt-1 font-serif-display italic text-xs sm:text-sm tracking-[0.22em] text-white/85">
                  Lễ Thành Hôn
                </p>
              </div>

              {/* Bottom Caption */}
              <p className="pointer-events-none absolute inset-x-4 bottom-3.5 text-center text-[10px] tracking-[0.18em] text-[#FAF8F4]/85">
                Hạnh phúc là khi có nhau.
              </p>
            </div>
          </motion.div>

          {/* PANEL 4: Bottom-Left Spread */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_LUXURY }}
            className="aspect-[16/10] bg-[#FAF8F4] p-2 sm:p-2.5 shadow-md text-[#2C2421]"
          >
            <div className="grid h-full grid-cols-2 gap-2 sm:gap-2.5">
              {/* Left half: vertical photo + script header */}
              <div className="relative flex flex-col h-full overflow-hidden">
                <p className="mb-1 text-center font-script text-base sm:text-lg leading-none text-[#4C1720]">
                  Our Story
                </p>
                <div
                  onClick={() =>
                    onPhotoClick("/images/portraits/HAJJ8884 copy.webp")
                  }
                  className="flex-1 overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                >
                  <img
                    src="/images/portraits/HAJJ8884 copy.webp"
                    alt="Tay trong tay"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Right half: mini collage */}
              <div className="flex flex-col h-full">
                <p className="mb-1 text-center font-script text-base sm:text-lg leading-none text-[#4C1720]">
                  Moments
                </p>
                <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-1.5">
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ8954(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ8954(1) copy.webp"
                      alt="Khoảnh khắc bên nhau"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ9209(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ9209(1) copy.webp"
                      alt="Tình yêu"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    onClick={() =>
                      onPhotoClick("/images/landscapes/HAJJ8179(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/landscapes/HAJJ8179(1) copy.webp"
                      alt="Ánh nhìn"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ9156(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ9156(1) copy.webp"
                      alt="Nụ cười"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.05]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Top-Right (Panel 2) + Middle-Right (Panel 3) + Bottom-Right (Panel 5) */}
        <div className="flex flex-col gap-3.5 sm:gap-4">
          {/* PANEL 2: Top-Right Spread */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.05, ease: EASE_LUXURY }}
            className="aspect-[16/10] bg-[#FAF8F4] p-2 sm:p-2.5 shadow-md text-[#2C2421]"
          >
            <div className="grid h-full grid-cols-12 gap-2 sm:gap-2.5">
              {/* Left 6 cols: Album title + 2 staggered photos */}
              <div className="col-span-6 flex flex-col justify-between h-full">
                <div className="text-center pt-0.5">
                  <p className="font-script text-xl sm:text-2xl leading-none text-[#4C1720]">
                    Album
                  </p>
                  <p className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-[#6A2530]/70">
                    Kỷ niệm chung đôi
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 flex-1 mt-1.5 min-h-0">
                  <div
                    onClick={() => onPhotoClick("/images/walk.webp")}
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/walk.webp"
                      alt="Sánh bước"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </div>
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ8408(1) copy.webp")
                    }
                    className="mt-3 overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ8408(1) copy.webp"
                      alt="Khoảnh khắc"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Right 6 cols: large portrait */}
              <div
                onClick={() =>
                  onPhotoClick("/images/portraits/HAJJ9209(1) copy.webp")
                }
                className="col-span-6 h-full overflow-hidden bg-[#2A1B18] cursor-zoom-in"
              >
                <img
                  src="/images/portraits/HAJJ9209(1) copy.webp"
                  alt="Nụ cười rạng rỡ"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
            </div>
          </motion.div>

          {/* PANEL 3: Middle-Right Spread (JUST US / LOVE YOU) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_LUXURY }}
            className="aspect-[16/10] bg-[#FAF8F4] p-2 sm:p-2.5 shadow-md text-[#2C2421]"
          >
            <div className="grid h-full grid-cols-12 gap-2 sm:gap-2.5">
              {/* Left 5 cols: JUST US photo + mini portrait */}
              <div className="col-span-5 flex flex-col gap-1.5 h-full">
                <div
                  onClick={() =>
                    onPhotoClick("/images/landscapes/backnwhite.webp")
                  }
                  className="relative flex-1 overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                >
                  <img
                    src="/images/landscapes/backnwhite.webp"
                    alt="Just Us"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center font-serif-display text-[9px] sm:text-[10px] tracking-[0.26em] text-white/95 drop-shadow">
                    JUST US
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 h-14 sm:h-16">
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ8954(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ8954(1) copy.webp"
                      alt="Kim Anh & Thành Đạt"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-center bg-[#EFEAE2] p-1 text-center">
                    <span className="text-[7px] sm:text-[8px] leading-tight text-[#4C1720]/80">
                      Trăm năm tình viên mãn
                    </span>
                  </div>
                </div>
              </div>

              {/* Right 7 cols: LOVE / YOU tiles + wide photo */}
              <div className="col-span-7 flex flex-col gap-1.5 h-full">
                <div className="grid grid-cols-3 gap-1.5 h-16 sm:h-20">
                  <div className="flex items-center justify-center bg-[#D6CEC2] text-[#FAF8F4] font-serif-display text-xs sm:text-sm tracking-[0.18em]">
                    YOU
                  </div>
                  <div
                    onClick={() =>
                      onPhotoClick("/images/portraits/HAJJ9141(1) copy.webp")
                    }
                    className="overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                  >
                    <img
                      src="/images/portraits/HAJJ9141(1) copy.webp"
                      alt="Khoảnh khắc dịu dàng"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-center bg-[#B5A99A] text-[#FAF8F4] font-serif-display text-xs sm:text-sm tracking-[0.18em]">
                    LOVE
                  </div>
                </div>
                <div
                  onClick={() =>
                    onPhotoClick("/images/landscapes/HAJJ8179(1) copy.webp")
                  }
                  className="flex-1 overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                >
                  <img
                    src="/images/landscapes/HAJJ8179(1) copy.webp"
                    alt="Lời hẹn ước"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* PANEL 5: Bottom-Right Spread (Y E S editorial) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_LUXURY }}
            className="aspect-[16/10] bg-[#FAF8F4] p-2 sm:p-2.5 shadow-md text-[#2C2421]"
          >
            <div className="grid h-full grid-cols-12 gap-2 sm:gap-2.5">
              {/* Left 6 cols: Y E S typography + photo + story */}
              <div className="col-span-6 flex flex-col justify-between h-full">
                <div className="flex items-start justify-between px-1">
                  <div className="font-serif-display text-2xl sm:text-3xl leading-[0.88] text-[#2C2421] tracking-tight">
                    <span className="block">Y</span>
                    <span className="block pl-4">E</span>
                    <span className="block">S</span>
                  </div>
                  <p className="max-w-[54%] text-right text-[7px] sm:text-[8px] leading-relaxed text-[#6A2530]/80 pt-1">
                    Từ khoảnh khắc này, hai trái tim cùng chung một nhịp đập.
                  </p>
                </div>
                <div
                  onClick={() => onPhotoClick("/images/hero.webp")}
                  className="mt-1.5 flex-1 overflow-hidden bg-[#2A1B18] cursor-zoom-in"
                >
                  <img
                    src="/images/hero.webp"
                    alt="Khoảnh khắc hạnh phúc"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Right 6 cols: full-height portrait */}
              <div
                onClick={() =>
                  onPhotoClick("/images/landscapes/HAJJ8254(1) copy.webp")
                }
                className="col-span-6 h-full overflow-hidden bg-[#2A1B18] cursor-zoom-in"
              >
                <img
                  src="/images/landscapes/HAJJ8254(1) copy.webp"
                  alt="Duyên lành"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Magazine Album Footer */}
      <div className="mt-4 sm:mt-5 flex items-center justify-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#FAF8F4]/90">
        <span>Kim Anh &amp; Thành Đạt</span>
        <span>·</span>
        <span>2026</span>
      </div>
    </motion.div>
  );
}
