import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
});

const silkscreen = localFont({
  src: [
    {
      path: "./fonts/Silkscreen-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Silkscreen-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-silkscreen",
});

const doto = localFont({
  src: "./fonts/Doto-Variable.woff2",
  variable: "--font-doto",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AWS Cloud Club CHARUSAT | Student Builder Group",
  description: "Official Website for AWS Cloud Club at CHARUSAT University. Empowering student builders with cloud technology, workshops, and innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Doto:wght@400;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${silkscreen.variable} ${doto.variable} antialiased bg-[#0b0f19] text-slate-100 min-h-screen`}
      >
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
