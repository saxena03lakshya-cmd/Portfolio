import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/content/content";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lakshya Saxena · Full-Stack Developer & AI Systems Engineer",
  description:
    "Lakshya Saxena (LS) — Full-Stack Developer at APEX Fashion Lab, offline AI systems builder (FRIDAY, WardGuard), and B.Tech CSE student at PWIOI.",
  openGraph: {
    title: "Lakshya Saxena · Full-Stack Developer & AI Systems Engineer",
    description:
      "I build offline AI systems, ship full-stack products & engineer 3D web experiences.",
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
    alternateName: "LS",
    jobTitle: "Full-Stack Developer & AI Systems Engineer",
    email: PROFILE.email,
    telephone: PROFILE.phone,
    url: PROFILE.github,
    sameAs: [PROFILE.linkedin, PROFILE.github],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
  };

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-white text-[#141414] antialiased selection:bg-[#1F3DFF] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
