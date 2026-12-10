import type { Metadata } from "next";
import { Instrument_Serif, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/content/content";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE GAMBIT — Lakshya Saxena · Full-Stack & AI Systems Architect",
  description:
    "Interactive storytelling portfolio of Lakshya Saxena: offline voice/privacy AI systems, production Shopify & full-stack engineering, and 27.35M+ views of localized generative audio.",
  openGraph: {
    title: "THE GAMBIT — Lakshya Saxena",
    description:
      "Every move was deliberate. Portfolio of Lakshya Saxena — Full-Stack Developer, AI Audio & Dubbing Engineer, and Generative AI Builder.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: "Full-Stack Developer & AI Systems Engineer",
    email: PROFILE.email,
    telephone: PROFILE.phone,
    url: PROFILE.github,
    sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.youtubeNanu, PROFILE.youtubeVibes],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${ibmPlexMono.variable} ${inter.variable} dark`}
    >
      <body className="bg-[#08090C] text-[#F2F2F2] antialiased selection:bg-[#2B4BFF] selection:text-[#F2F2F2]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
