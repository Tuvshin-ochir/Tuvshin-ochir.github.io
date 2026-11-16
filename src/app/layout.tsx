import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-unbounded",
  display: "swap",
});

const sans = Onest({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-onest",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Tuvshin-Ochir Gansoyol — Full-Stack Developer";
const description =
  "Full-stack developer from Ulaanbaatar with 4+ years building web products — from polished interfaces to the APIs, queues and databases behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  keywords: ["Tuvshin-Ochir", "Gansoyol", "Full-stack developer", "Next.js", "React", "Node.js", "Ulaanbaatar", "Mongolia"],
  authors: [{ name: "Tuvshin-Ochir Gansoyol" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    alternateLocale: ["mn_MN"],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
