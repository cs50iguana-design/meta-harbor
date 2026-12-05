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
  metadataBase: new URL("https://meta-harbor-6zy.pages.dev"),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: `%s — ${site.brand.name}`,
  },
  description:
    "Strategic advertising, creative content and performance-led marketing to help businesses reach the right audience and grow with confidence. Meta Ads management, YouTube SEO and short-form video editing — an independent practice by Ali Umer.",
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
      "Strategic advertising, creative content and performance-led marketing to help businesses reach the right audience and grow with confidence.",
    type: "website",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description:
      "Strategic advertising, creative content and performance-led marketing to help businesses reach the right audience and grow with confidence.",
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
