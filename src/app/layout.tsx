import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ContentForge | AI Content Creation Studio",
  description: "Forge your content, level up your creativity. A gamified AI content creation platform powered by advanced language models.",
  keywords: ["AI", "content creation", "blog", "social media", "marketing", "copywriting"],
  authors: [{ name: "ContentForge" }],
  openGraph: {
    title: "ContentForge | AI Content Creation Studio",
    description: "Forge your content, level up your creativity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${dmSans.variable} antialiased`}
        style={{ fontFamily: "var(--font-body)" }}
      >
        {children}
      </body>
    </html>
  );
}
