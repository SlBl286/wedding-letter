"use client";

import { motion } from "framer-motion";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CeremonyCardData {
  ceremonyTitle: string;
  sideLabel: string;
  parents: string;
  childRole: string;
  childName: string;
  dayOfWeek: string;
  monthLabel: string;
  dayNumber: string;
  yearLabel: string;
  lunarDate: string;
  venueTitle: string;
  address: string;
  mapUrl?: string;
}

const CEREMONIES: CeremonyCardData[] = [
  {
    ceremonyTitle: "Lễ Vu Quy",
    sideLabel: "Nhà Gái",
    parents: "Ông Hoàng Kim Ngọc · Bà Lê Thị Lan",
    childRole: "Trưởng nữ",
    childName: "Hoàng Lê Kim Anh",
    dayOfWeek: "Thứ Năm",
    monthLabel: "Tháng 12",
    dayNumber: "24",
    yearLabel: "Năm 2026",
    lunarDate: "Tức ngày 16 tháng 11 năm Bính Ngọ",
    venueTitle: "Tại Tư Gia Nhà Gái",
    address:
      "12A Triệu Thị Khoan Hoà, khu dân cư Tỉnh Uỷ, Đồng Tâm, Vĩnh Yên, Phú Thọ",
    mapUrl: "https://maps.app.goo.gl/cTVdQ1pjGwHh1Zif8",
  },
  {
    ceremonyTitle: "Lễ Thành Hôn",
    sideLabel: "Nhà Trai",
    parents: "Ông Đỗ Văn Tuấn · Bà Nguyễn Thị Loan",
    childRole: "Trưởng nam",
    childName: "Đỗ Thành Đạt",
    dayOfWeek: "Thứ Năm",
    monthLabel: "Tháng 12",
    dayNumber: "24",
    yearLabel: "Năm 2026",
    lunarDate: "Tức ngày 16 tháng 11 năm Bính Ngọ",
    venueTitle: "Tại Tư Gia Nhà Trai",
    address: "Số 4, ngõ 10 đường Nguyễn Khoan, Yên Lạc, Vĩnh Phúc",
    mapUrl: "https://maps.app.goo.gl/w5FoXqxqZH9jrzpo6",
  },
];

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute h-10 w-10 text-[#781822]/55 ${className}`}
    >
      {/* Classic East Asian stepped/scrollwork corner filigree */}
      <path
        d="M3 45V13C3 7.477 7.477 3 13 3H45"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 40V16C8 11.582 11.582 8 16 8H40"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M3 20H12V12H20V3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      <circle cx="15.5" cy="15.5" r="1.6" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

function HeartMapPinIcon() {
  return (
    <svg
      viewBox="0 0 36 44"
      fill="none"
      aria-hidden="true"
      className="mx-auto h-9 w-8 text-[#781822]"
    >
      <path
        d="M18 2C9.716 2 3 8.716 3 17C3 27.5 18 41 18 41C18 41 33 27.5 33 17C33 8.716 26.284 2 18 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 23.2C18 23.2 12 19.3 12 15.1C12 13.1 13.5 11.7 15.2 11.7C16.4 11.7 17.4 12.4 18 13.3C18.6 12.4 19.6 11.7 20.8 11.7C22.5 11.7 24 13.1 24 15.1C24 19.3 18 23.2 18 23.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <ellipse
        cx="18"
        cy="41.5"
        rx="7.5"
        ry="1.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

interface FamilyInfoSectionProps {
  salutation?: string;
  guestName?: string;
}

export function FamilyInfoSection({
  salutation = "Trân Trọng Kính Mời",
  guestName,
}: FamilyInfoSectionProps) {
  return (
    <section
      id="family-info"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#2C0A0F]/45 border-y border-[#F5EFE4]/12"
    >
      <div className="max-w-4xl mx-auto">
        {/* Top Editorial Invitation Header (matching reference layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_LUXURY }}
          className="text-center mb-12 sm:mb-14"
        >
          <p className="font-serif-display text-sm sm:text-base uppercase tracking-[0.26em] text-[#F5EFE4]/90">
            {salutation}
          </p>

          {guestName && (
            <p className="mt-2 font-serif-display italic text-2xl sm:text-3xl text-[#F7DFB8] tracking-[0.03em]">
              {guestName}
            </p>
          )}

          <div className="mx-auto my-3.5 w-36 border-t border-dotted border-[#F5EFE4]/35" />

          <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#F5EFE4]/75 leading-relaxed">
            Tham dự bữa cơm thân mật cùng
            <br />
            gia đình chúng tôi
          </p>

          {/* Couple Names with subtle watermark & */}
          <div className="relative my-6 sm:my-7 flex flex-col items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute font-script text-[6.5rem] sm:text-[7.5rem] leading-none text-[#F5EFE4]/[0.08] select-none"
            >
              &amp;
            </span>
            <p className="relative font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.16em] text-[#FAF6EC]">
              Kim Anh
            </p>
            <p className="relative mt-2 font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.16em] text-[#FAF6EC]">
              Thành Đạt
            </p>
          </div>

          <div className="mx-auto h-10 w-px bg-[#F5EFE4]/30" />
        </motion.div>

        {/* Two Ceremonies: Lễ Vu Quy & Lễ Thành Hôn */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CEREMONIES.map((ceremony, index) => (
            <motion.div
              key={ceremony.ceremonyTitle}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: EASE_LUXURY,
              }}
              className="relative border border-[#781822]/35 bg-[#F4EDE0] px-6 py-10 sm:px-8 sm:py-12 text-center flex flex-col justify-between shadow-[0_22px_50px_-16px_rgba(15,2,4,0.55)]"
            >
              {/* Ornate East Asian Double Hairline + 4 Corner Filigrees */}
              <div className="pointer-events-none absolute inset-2 border border-[#781822]/20" />
              <div className="pointer-events-none absolute inset-3.5 border border-dotted border-[#781822]/25" />
              <CornerOrnament className="top-1.5 left-1.5" />
              <CornerOrnament className="top-1.5 right-1.5 rotate-90" />
              <CornerOrnament className="bottom-1.5 right-1.5 rotate-180" />
              <CornerOrnament className="bottom-1.5 left-1.5 -rotate-90" />

              <div className="relative z-10">
                {/* Family & Child Info */}
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#781822]/70">
                  {ceremony.sideLabel}
                </p>
                <p className="mt-1.5 font-serif-display text-sm sm:text-base text-[#5E1620]">
                  {ceremony.parents}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#781822]/75">
                  {ceremony.childRole} ·{" "}
                  <span className="text-[#5E1620] font-semibold">
                    {ceremony.childName}
                  </span>
                </p>

                <div className="mx-auto my-5 h-6 w-px bg-[#781822]/25" />

                {/* Ceremony Title */}
                <h3 className="font-serif-display text-2xl sm:text-3xl uppercase tracking-[0.14em] text-[#781822]">
                  {ceremony.ceremonyTitle}
                </h3>

                {/* Day of Week */}
                <p className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#781822]/80">
                  {ceremony.dayOfWeek}
                </p>

                {/* 3-Column Date Block: THÁNG 12 | 24 | NĂM 2026 */}
                <div className="mt-4 grid grid-cols-3 items-center max-w-[300px] mx-auto">
                  <span className="text-xs sm:text-sm uppercase tracking-[0.16em] text-[#781822]/85">
                    {ceremony.monthLabel}
                  </span>
                  <span className="border-x border-[#781822]/30 py-0.5 font-serif-display text-4xl sm:text-[2.75rem] font-semibold leading-none text-[#781822] tabular-nums">
                    {ceremony.dayNumber}
                  </span>
                  <span className="text-xs sm:text-sm uppercase tracking-[0.16em] text-[#781822]/85">
                    {ceremony.yearLabel}
                  </span>
                </div>

                {/* Lunar Date */}
                <p className="mt-4 font-serif-display italic text-xs sm:text-sm text-[#781822]/80">
                  {ceremony.lunarDate}
                </p>

                {/* Venue Title with top hairline */}
                <div className="mx-auto mt-5 pt-4 border-t border-[#781822]/20 max-w-[240px]">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#5E1620] font-medium">
                    {ceremony.venueTitle}
                  </p>
                </div>

                {/* Full Address */}
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#781822]/85 min-h-[2.6rem]">
                  {ceremony.address}
                </p>
              </div>

              {/* Bottom Map Button */}
              <div className="relative z-10 mt-6">
                {ceremony.mapUrl ? (
                  <a
                    href={ceremony.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Xem bản đồ ${ceremony.venueTitle}`}
                    title="Mở Google Maps"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#9B1B27] px-6 py-3 text-[#FAF6EC] shadow-[0_8px_20px_-6px_rgba(120,24,34,0.55)] transition-all duration-300 hover:bg-[#781822] hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <svg
                      viewBox="0 0 36 44"
                      fill="none"
                      aria-hidden="true"
                      className="h-5 w-4 shrink-0 text-[#FAF6EC]"
                    >
                      <path
                        d="M18 2C9.716 2 3 8.716 3 17C3 27.5 18 41 18 41C18 41 33 27.5 33 17C33 8.716 26.284 2 18 2Z"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M18 23.2C18 23.2 12 19.3 12 15.1C12 13.1 13.5 11.7 15.2 11.7C16.4 11.7 17.4 12.4 18 13.3C18.6 12.4 19.6 11.7 20.8 11.7C22.5 11.7 24 13.1 24 15.1C24 19.3 18 23.2 18 23.2Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.16em]">
                      Xem bản đồ
                    </span>
                  </a>
                ) : (
                  <HeartMapPinIcon />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
