import type { Metadata } from "next";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Alex+Brush&family=Be+Vietnam+Pro:wght@300;400;500;600&family=Great+Vibes&family=Monsieur+La+Doulaise&family=Pinyon+Script&family=Playfair+Display:ital,wght@0,400..700;1,400..600&display=swap";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kim Anh & Thành Đạt — Wedding Invitation",
  description: "Thiệp mời lễ thành hôn của Kim Anh và Thành Đạt.",
  openGraph: {
    title: "Kim Anh & Thành Đạt — Wedding Invitation",
    description: "Thiệp mời lễ thành hôn của Kim Anh và Thành Đạt.",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1024,
        height: 747,
        type: "image/jpeg",
        alt: "Kim Anh & Thành Đạt — Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kim Anh & Thành Đạt — Wedding Invitation",
    description: "Thiệp mời lễ thành hôn của Kim Anh và Thành Đạt.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-screen bg-[#FAF9F5] text-[#151815] antialiased">
        {children}
      </body>
    </html>
  );
}
