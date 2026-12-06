import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/content/siteContent";
import { Providers } from "@/components/Providers";

/* Inter is self-hosted at build time by Next.js (no runtime CDN). */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meta-harbor-6zy.pages.dev"),
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: `%s — ${site.brand.name}`,
  },
  description:
    "Meta Ads management, YouTube SEO and short-form video editing for small businesses — an independent practice by Ali Umer, with numbers you can actually check.",
  keywords: [
    "Meta Ads Management",
    "Facebook Ads",
    "Instagram Ads",
    "YouTube SEO",
    "short-form video editing",
    "Meta Harbor",
    "Ali Umer",
  ],
  openGraph: {
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description:
      "Meta Ads management, YouTube SEO and short-form video editing — an independent practice by Ali Umer.",
    type: "website",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description:
      "Meta Ads management, YouTube SEO and short-form video editing — an independent practice by Ali Umer.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
