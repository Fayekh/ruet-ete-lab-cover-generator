import type { Metadata } from "next";
import { Geist, Geist_Mono, Tinos } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// --- 1. Google Fonts ---
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Tinos is a metric-compatible replacement for Times New Roman
const timesNewRoman = Tinos({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-times",
  subsets: ["latin"],
  display: "swap",
});

// --- 2. Local Custom Fonts ---
// These paths must match your "app/fonts/" folder EXACTLY.

const bellMt = localFont({
  src: [
    {
      path: "./fonts/bell.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/bell-italic.ttf", // This gives you the cursive style
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/bell-bold.ttf", // This gives you the thick bold style
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-bell",
  display: "swap",
});

const centuryGothic = localFont({
  src: [
    {
      path: "./fonts/gothic.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/gothic-bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/gothic-italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/gothic-bold-italic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-gothic",
  display: "swap",
});

const calistoMt = localFont({
  src: "./fonts/calist.ttf", // Matches your renamed file
  variable: "--font-calisto",
  display: "swap",
});

const lucidaFax = localFont({
  src: "./fonts/lfax.ttf", // Matches your renamed file
  variable: "--font-lucida",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RUET ETE Lab Cover",
  description: "RUET ETE Lab Cover Generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          ${timesNewRoman.variable} 
          ${bellMt.variable} 
          ${calistoMt.variable} 
          ${lucidaFax.variable} 
          ${centuryGothic.variable}
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}
