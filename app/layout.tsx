import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile, siteUrl } from "@/lib/portfolio";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const title = profile.name + " — " + profile.title;
const description =
  "Explore Min Maw Oo’s full-stack projects, backend architecture and an interactive FastAPI walkthrough. Computer Science student at Rangsit University, Thailand.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s — Min Maw Oo" },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/portfolio.webp",
        width: 1440,
        height: 820,
        alt: "Min Maw Oo, Full-Stack Developer, with a blue linework monogram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portfolio.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
