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
        url: "/stack.webp",
        width: 1672,
        height: 941,
        alt: "Four glass layers illuminated in blue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/stack.webp"],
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
