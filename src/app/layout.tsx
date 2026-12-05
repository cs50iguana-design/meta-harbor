import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/siteContent";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metaharbor.vercel.app"),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: `%s — ${site.brand.name}`,
  },
  description:
    "AI-assisted advertising management, research, and creative production designed around your business objectives. Meta Ads Management, YouTube SEO, and short-form video editing — an independent practice by Ali Umer.",
  keywords: [
    "Meta Ads Management",
    "Facebook Ads",
    "Instagram Ads",
    "YouTube SEO",
    "short-form video editing",
    "AI-assisted marketing research",
    "Meta Harbor",
    "Ali Umer",
  ],
  openGraph: {
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description:
      "AI-assisted advertising management, research, and creative production designed around your business objectives.",
    type: "website",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description:
      "AI-assisted advertising management, research, and creative production designed around your business objectives.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
