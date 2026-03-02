import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kishore-portfolio.vercel.app"),
  title: {
    default: "Kishore Kumar | Full Stack Developer & AI Engineer",
    template: "%s | Kishore Kumar"
  },
  description:
    "Premium portfolio of Kishore Kumar - full stack developer and AI-focused engineer building high-performance digital products.",
  keywords: [
    "Kishore Kumar",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js Developer",
    "Freelance Developer",
    "Hackathon Winner",
    "Portfolio"
  ],
  openGraph: {
    title: "Kishore Kumar | Full Stack Developer & AI Engineer",
    description:
      "Building premium, scalable products with full-stack engineering and practical AI integrations.",
    type: "website",
    url: "https://kishore-portfolio.vercel.app",
    siteName: "Kishore Kumar Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Kishore Kumar | Full Stack Developer & AI Engineer",
    description:
      "Open to freelance, collaborations, and high-impact opportunities."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${syne.variable}`}>
      <body className="font-[var(--font-body)]">
        <div className="pointer-events-none fixed inset-0 -z-10 grid-pattern opacity-30" aria-hidden />
        {children}
      </body>
    </html>
  );
}