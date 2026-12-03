import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Yaseen Ahmad | PHP Laravel Developer",
  description:
    "PHP Laravel developer with 4+ years of experience and 15+ Laravel projects across e-commerce, SaaS, LMS, fintech and game backends. Based in Islamabad, Pakistan.",
  icons: {
    icon: [
      { url: "/img/favicon.svg", type: "image/svg+xml" },
      { url: "/img/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/img/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#0b1530" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
