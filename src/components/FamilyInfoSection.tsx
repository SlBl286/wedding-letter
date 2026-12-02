"use client";

import { motion } from "framer-motion";
import { Calendar, Home, MapPin } from "lucide-react";

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FamilyCardData {
  sideLabel: string;
  father: string;
  mother: string;
  roleLabel: string;
  childTitle: string;
  childName: string;
  address: string;
  mealTitle: string;
  mealDate: string;
  mealLunar: string;
  mealLocation: string;
}

const FAMILIES: FamilyCardData[] = [
  {
    sideLabel: "Nhà Trai",
    father: "Ông Đỗ Văn Tuấn",
    mother: "Bà Nguyễn Thị Loan",
    roleLabel: "Trưởng nam",
    childTitle: "Chú rể",
    childName: "Đỗ Thành Đạt",
    address: "Số 4, ngõ 10 đường Nguyễn Khoan, Yên Lạc, Vĩnh Phúc",
    mealTitle: "Bữa cơm thân mật",
    mealDate: "Ngày 24 · 12 · 2026 (Dương lịch)",
    mealLunar: "Tức ngày 16 · 11 năm Bính Ngọ",
    mealLocation: "Tổ chức tại Tư gia nhà trai",
  },
  {
    sideLabel: "Nhà Gái",
    father: "Ông Hoàng Kim Ngọc",
    mother: "Bà Lê Thị Lan",
    roleLabel: "Trưởng nữ",
    childTitle: "Cô dâu",
    childName: "Hoàng Lê Kim Anh",
    address:
      "12A Triệu Thị Khoan Hoà, khu dân cư Tỉnh Uỷ, Đồng Tâm, Vĩnh Yên, Phú Thọ",
    mealTitle: "Bữa cơm thân mật",
    mealDate: "Ngày 24 · 12 · 2026 (Dương lịch)",
    mealLunar: "Tức ngày 16 · 11 năm Bính Ngọ",
    mealLocation: "Tổ chức tại Tư gia nhà gái",
  },
];

export function FamilyInfoSection() {
  return (
    <section
      id="family-info"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#320E14] border-y border-[#F5EFE4]/12"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_LUXURY }}
          className="text-center mb-12 sm:mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#F5EFE4]/60 mb-2">
            Trân trọng báo tin
          </p>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#F5EFE4]">
            Hai Bên Gia Đình
          </h2>
          <p className="mt-3 font-serif-display italic text-base sm:text-lg text-[#F5EFE4]/75">
            Cùng chung vui trong ngày trọng đại của hai con chúng tôi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FAMILIES.map((family, index) => (
            <motion.div
              key={family.sideLabel}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: EASE_LUXURY,
              }}
              className="relative border border-[#F5EFE4]/18 bg-[#44161D]/75 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div className="pointer-events-none absolute inset-2.5 border border-[#F5EFE4]/10" />

              <div className="relative z-10 text-center">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#F5EFE4]/65">
                  {family.sideLabel}
                </p>

                <div className="mt-4 space-y-1 font-serif-display text-lg sm:text-xl text-[#FAF6EC]">
                  <p>{family.father}</p>
                  <p>{family.mother}</p>
                </div>

                <div className="my-5 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-[#F5EFE4]/20" />
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#F5EFE4]/55">
                    {family.roleLabel}
                  </span>
                  <span className="h-px w-10 bg-[#F5EFE4]/20" />
                </div>

                <p className="text-[11px] uppercase tracking-[0.24em] text-[#F5EFE4]/65">
                  {family.childTitle}
                </p>
                <p className="mt-1.5 font-script text-4xl sm:text-[2.6rem] leading-tight text-[#FAF6EC]">
                  {family.childName}
                </p>
              </div>

              <div className="relative z-10 mt-7 pt-6 border-t border-[#F5EFE4]/14 space-y-3.5 text-xs sm:text-sm text-[#F5EFE4]/82">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#F5EFE4]/60" />
                  <p className="leading-relaxed">{family.address}</p>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0 mt-0.5 text-[#F5EFE4]/60" />
                  <div>
                    <p className="font-medium text-[#FAF6EC]">
                      {family.mealTitle}
                    </p>
                    <p className="mt-0.5 text-[#F5EFE4]/80">
                      {family.mealDate}
                    </p>
                    <p className="text-xs italic text-[#F5EFE4]/65">
                      {family.mealLunar}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Home className="h-4 w-4 shrink-0 mt-0.5 text-[#F5EFE4]/60" />
                  <p>{family.mealLocation}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
