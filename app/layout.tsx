import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

// Google Sans Flex is not in next/font's catalogue yet, so it loads from Google Fonts directly
const fontHref = "https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&display=swap";

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
// Inter is the logo wordmark face in the Tejiq.ai brand system
const inter = Inter({ subsets: ["latin"], weight: ["500"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Tejiq.ai | One AI platform for every workflow",
  icons: { icon: "/brand/tejiq-mark-light-bg.svg" },
  description:
    "WinGrid CRM, Adya voice calling and an LMS suite with Training & Placement, Campus Nexus and CMS, built as one intelligent platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistMono.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={fontHref} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
