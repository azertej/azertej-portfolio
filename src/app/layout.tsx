import type { Metadata } from "next";
import { Geist, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n/LanguageProvider";

// Variable fonts — single file covers all weights, fixes the preload warning
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azer Tej — Full-Stack Developer",
  description:
    "Full-stack developer crafting fast, precise, and expressive web experiences. Based in Tunisia.",
  keywords: ["developer", "full-stack", "Next.js", "React", "TypeScript", "NestJS", "Tunisia"],
  authors: [{ name: "Azer Tej" }],
  openGraph: {
    title: "Azer Tej — Full-Stack Developer",
    description:
      "Full-stack developer crafting fast, precise, and expressive web experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Azer Tej — Full-Stack Developer",
    description:
      "Full-stack developer crafting fast, precise, and expressive web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Runs before paint — sets dark/light class from storage to prevent FOUC */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="grain min-h-screen" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
