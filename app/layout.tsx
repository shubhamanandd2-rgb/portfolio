import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.scss";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  title: "Shubham Anand — UI/UX & Product Designer",
  description:
    "Shubham Anand is a multidisciplinary designer from Patna, India, with an Applied Art background and a focus on UI/UX and junior product design.",
  applicationName: "Shubham Anand Portfolio",
  authors: [{ name: "Shubham Anand" }],
  creator: "Shubham Anand",
  openGraph: {
    title: "Shubham Anand — UI/UX & Product Designer",
    description:
      "Applied art roots. Product design in progress. A portfolio by Shubham Anand, based in Patna, India.",
    type: "website",
    locale: "en_IN",
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
    ...(siteUrl ? { images: [
      {
        url: new URL("/images/shubham-headshot.webp", siteUrl).toString(),
        width: 1085,
        height: 1449,
        alt: "Shubham Anand wearing a dark suit and glasses",
      },
    ] } : {}),
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: "Shubham Anand — UI/UX & Product Designer",
    description:
      "Applied art roots. Product design in progress. A portfolio by Shubham Anand, based in Patna, India.",
    ...(siteUrl ? { images: [new URL("/images/shubham-headshot.webp", siteUrl).toString()] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3ebdd",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
