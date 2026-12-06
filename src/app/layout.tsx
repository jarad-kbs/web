import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Variable.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-VariableItalic.ttf",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const siteUrl = "https://www.keystonebeaverstrategies.com";
const siteTitle =
  "Beaver Consulting & Conflict Solutions | Portland, Oregon | Keystone Beaver Strategies";
const siteDescription =
  "Beaver consulting firm in Portland, Oregon. We resolve beaver conflicts and prevent beaver damage with pond levelers, culvert protection, and tree caging — stopping flooding while supporting beaver coexistence and restoration.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Keystone Beaver Strategies",
  },
  description: siteDescription,
  keywords: [
    "beaver consulting",
    "beaver consultant",
    "beaver consulting firm",
    "beaver prevention",
    "beaver damage prevention",
    "beaver conflict",
    "beaver coexistence",
    "beaver restoration",
    "beaver management Oregon",
    "beaver problems Portland",
    "pond leveler",
    "flow device",
    "beaver deceiver",
    "culvert protection",
    "tree caging",
    "beaver dam flooding",
    "nonlethal beaver management",
    "process-based restoration",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Keystone Beaver Strategies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Beaver dam holding back a wetland pond",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-20">
      <body
        className={`${satoshi.variable} ${satoshi.className} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
