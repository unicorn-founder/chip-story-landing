import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chips Story — Track Your Poker Tournament Journey",
  description:
      "Snap your chip stack at every break. Track your stack progression across rounds and tournaments. The poker tournament tracking app for serious players.",
  keywords: [
    "poker tournament tracker",
    "chip stack tracker",
    "poker app",
    "tournament poker",
    "poker stack counting",
    "WSOP tracker",
    "poker progression",
    "live poker app",
  ],
  authors: [{ name: "Chips Story" }],
  creator: "Chips Story",
  metadataBase: new URL("https://chipsstory.com"), // update to your actual domain
  openGraph: {
    title: "Chips Story — Track Your Poker Tournament Journey",
    description:
        "Snap your chip stack at every break. Watch your stack evolve across tournaments. Know exactly where you stand.",
    url: "https://chipsstory.com",
    siteName: "Chips Story",
    images: [
      {
        url: "/og-image.png", // add a 1200x630 image to your /public folder
        width: 1200,
        height: 630,
        alt: "Chips Story — Poker Tournament Stack Tracker",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chips Story — Track Your Poker Tournament Journey",
    description:
        "Snap your chip stack at every break. Watch your stack evolve across tournaments.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
          lang="en"
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
      <body className="min-h-full flex flex-col">{children}</body>
      </html>
  );
}