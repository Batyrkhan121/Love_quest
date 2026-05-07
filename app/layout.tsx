import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded, Onest } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/ui/PageTransition";
import { HeaderHUD } from "@/components/ui/HeaderHUD";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Date QUEST",
  description: "Cyber-Pop gamified app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} ${onest.variable} h-full antialiased dark`}
    >
      <body className="bg-[#050505] text-white min-h-full flex flex-col font-sans relative z-0">
        <AnimatedBackground />
        <HeaderHUD />
        <main className="relative z-10 w-full min-h-screen flex flex-col">
          <PageTransition>{children}</PageTransition>
        </main>
      </body>
    </html>
  );
}
