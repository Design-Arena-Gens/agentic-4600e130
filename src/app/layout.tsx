import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nipun Guru | AI Companion for Indian Primary Teachers",
  description:
    "Generate lesson sparks, visual storyboards, and child-friendly ebooks tailored for Indian primary classrooms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-transparent antialiased`}
      >
        <div className="aurora-layer" aria-hidden="true" />
        <div className="relative">{children}</div>
      </body>
    </html>
  );
}
