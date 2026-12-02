"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

interface Wish {
  id: number;
  name: string;
  message: string;
  created_at: string;
}

interface RsvpAndWishesProps {
  invitationCode?: string;
  defaultName?: string;
  defaultSide?: "bride" | "groom" | "both";
}

export function RsvpAndWishes({
  defaultName = "",
}: RsvpAndWishesProps) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [wishName, setWishName] = useState(defaultName);
  const [wishMessage, setWishMessage] = useState("");
  const [wishSubmitting, setWishSubmitting] = useState(false);
  const [wishSuccess, setWishSuccess] = useState(false);
  const [wishError, setWishError] = useState("");

  useEffect(() => {
    fetch("/api/wishes")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.wishes)) {
          setWishes(data.wishes);
        }
      })
      .catch(() => {});
  }, []);

  async function handleWishSubmit(e: React.FormEvent) {
    e.preventDefault();
    setWishError("");
    setWishSuccess(false);
    setWishSubmitting(true);

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: wishName,
          message: wishMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setWishError(data.error || "Có lỗi xảy ra, vui lòng thử lại.");
      } else if (data.wish) {
        setWishes((prev) => [data.wish, ...prev]);
        setWishName("");
        setWishMessage("");
        setWishSuccess(true);
      }
    } catch {
      setWishError("Không thể kết nối máy chủ.");
    } finally {
      setWishSubmitting(false);
    }
  }

  return (
    <section
      id="wishes"
      className="relative py-24 sm:py-32 px-6 bg-[#2C0A0F]/45 border-t border-[#F5EFE4]/12"
    >
      <div className="max-w-2xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#F5EFE4]/60 mb-3">
            Sổ Lưu Bút
          </p>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-normal text-[#F5EFE4]">
            Gửi lời nhắn
          </h2>
          <p className="mt-3 font-serif-display italic text-base sm:text-lg text-[#F5EFE4]/85">
            Lưu lại những lời chúc tốt đẹp dành cho{" "}
            <span className="whitespace-nowrap">Kim Anh &amp; Thành Đạt</span>
          </p>
        </motion.div>

        {/* Framed Vintage Stationery Form */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative border border-[#F5EFE4]/18 bg-[#44161D]/75 p-7 sm:p-11"
        >
          <div className="pointer-events-none absolute inset-2.5 border border-[#F5EFE4]/10" />

          <form onSubmit={handleWishSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.24em] text-white mb-2">
                Tên của bạn
              </label>
              <input
                type="text"
                required
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Tên hoặc biệt danh"
                className="w-full border-b border-[#F5EFE4]/35 bg-transparent py-3 text-base text-white placeholder:text-white/50 focus:border-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.24em] text-white mb-2">
                Lời chúc
              </label>
              <textarea
                rows={3}
                required
                value={wishMessage}
                onChange={(e) => setWishMessage(e.target.value)}
                placeholder="Gửi vài lời chúc tốt đẹp đến cô dâu & chú rể..."
                className="w-full border-b border-[#F5EFE4]/35 bg-transparent py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none transition-colors resize-none"
              />
            </div>

            {wishError && (
              <p className="text-xs text-[#F4B4B8]">{wishError}</p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <span className="text-xs text-[#F5EFE4]/80">
                {wishSuccess ? "Đã lưu lời chúc của bạn." : ""}
              </span>
              <button
                type="submit"
                disabled={wishSubmitting}
                className="inline-flex items-center justify-center gap-2.5 border border-[#F5EFE4]/35 bg-[#F5EFE4] px-8 py-3.5 text-[11px] uppercase tracking-[0.25em] text-[#3B1218] font-medium transition-all hover:bg-[#FAF6EC] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                {wishSubmitting ? "Đang gửi..." : "Gửi lời chúc"}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Wishes Wall */}
        {wishes.length > 0 && (
          <div className="mt-14 divide-y divide-[#F5EFE4]/14 border-t border-[#F5EFE4]/14">
            {wishes.map((wish) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="py-6"
              >
                <p className="font-serif-display text-lg sm:text-xl italic text-[#F5EFE4]/92 leading-relaxed">
                  “{wish.message}”
                </p>
                <p className="mt-2.5 text-[11px] uppercase tracking-[0.24em] text-[#F5EFE4]/60">
                  — {wish.name}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
