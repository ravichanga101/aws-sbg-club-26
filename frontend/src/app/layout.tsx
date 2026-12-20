import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/site";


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
  metadataBase: new URL(SITE_URL),
  title: "AWS SBG CHARUSAT | AWS Club & Student Builder Group",
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  // Event pages override this with their own URL.
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  // Set GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Google Search Console.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

// Tells search engines the names this club is known by and its official profiles.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: ["AWS Student Builder Group CHARUSAT", "AWS Cloud Club CHARUSAT", "AWS Club CHARUSAT"],
      url: SITE_URL,
    },
    {
      "@type": "Organization",
      name: "AWS Student Builder Group CHARUSAT",
      alternateName: [SITE_NAME, "AWS Cloud Club CHARUSAT", "AWS Club CHARUSAT"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: "awssbg@charusat.ac.in",
      description: SITE_DESCRIPTION,
      parentOrganization: {
        "@type": "CollegeOrUniversity",
        name: "Charotar University of Science and Technology (CHARUSAT)",
        url: "https://www.charusat.ac.in/",
      },
      sameAs: [
        "https://www.meetup.com/aws-sbg-at-charotar-university-of-science-and-technology/",
        "https://www.linkedin.com/company/asc-charusat/",
        "https://www.instagram.com/awssbg_charusat/",
      ],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
