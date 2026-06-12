import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QalaJob AI",
  description: "AI-powered HR platform for students and employers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body
  className="
    min-h-full
    overflow-x-hidden
    bg-white
    text-black
    dark:bg-[#030712]
    text-white
    transition-colors
    duration-300
  "
>

        <LanguageProvider>

          {children}

        </LanguageProvider>

      </body>

    </html>
  );
}