import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ThemeProvider from "./components/ThemeProvider";

/* ── Fonts ── */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

/* ── Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "CSE Department | IIT Indore",
    template: "%s | CSE · IIT Indore",
  },
  description:
    "Department of Computer Science & Engineering, Indian Institute of Technology Indore — research, academics, and innovation at the frontier of computation.",
  keywords: [
    "IIT Indore",
    "Computer Science",
    "CSE",
    "Engineering",
    "Research",
    "AI",
    "Machine Learning",
    "PhD",
    "MTech",
    "BTech",
  ],
  authors: [{ name: "CSE Department, IIT Indore" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://cse.iiti.ac.in",
    siteName: "CSE · IIT Indore",
    title: "Computer Science & Engineering | IIT Indore",
    description:
      "Advancing the frontiers of computation through world-class research and education.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  metadataBase: new URL("https://cse.iiti.ac.in"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1628" },
  ],
};

/* ── Root Layout ── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
