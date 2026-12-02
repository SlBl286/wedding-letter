import type { Metadata } from "next";
import {
  Alex_Brush,
  Be_Vietnam_Pro,
  Great_Vibes,
  Monsieur_La_Doulaise,
  Pinyon_Script,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const monsieur = Monsieur_La_Doulaise({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-monsieur",
  display: "swap",
});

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
    <html
      lang="vi"
      className={`${playfair.variable} ${beVietnam.variable} ${pinyon.variable} ${greatVibes.variable} ${alexBrush.variable} ${monsieur.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F5] text-[#151815] antialiased">
        {children}
      </body>
    </html>
  );
}
