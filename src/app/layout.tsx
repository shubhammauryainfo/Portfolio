import localFont from "next/font/local";
import { Archivo_Black, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "aos/dist/aos.css";
import { AosProvider } from "@/components/aos-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
  display: "swap"
});

const agustina = localFont({
  src: "../../public/assets/fonts/Agustina.woff",
  variable: "--font-logo",
  display: "swap"
});

const siteUrl = "https://shubhammaurya.tech";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffef1" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shubham Maurya | Full-Stack Developer",
    template: "%s | Shubham Maurya"
  },
  description:
    "Full-stack developer (MERN, Next.js, TypeScript, Laravel) based in Mumbai, India. Building production-style web apps, cloud deployment platforms, and Co-Founder of Nexbytes Technologies.",
  keywords: [
    "Shubham Maurya",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Laravel Developer",
    "Mumbai Developer",
    "Nexbytes Technologies",
    "Web Developer Portfolio"
  ],
  authors: [{ name: "Shubham Maurya", url: siteUrl }],
  creator: "Shubham Maurya",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Shubham Maurya",
    title: "Shubham Maurya | Full-Stack Developer",
    description:
      "Full-stack developer (MERN, Next.js, TypeScript, Laravel) in Mumbai, India. Creator of FlickDesk, FleekFiles, and Ex Intern At Sai Ashirwad Infomatia, Bhayendar."
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Maurya | Full-Stack Developer",
    description:
      "Full-stack developer (MERN, Next.js, TypeScript, Laravel) in Mumbai, India. Building production-style web apps and digital products."
  },
  icons: {
    icon: "/favicon.ico"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${archivoBlack.variable} ${jetbrainsMono.variable} ${agustina.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=s||p;}catch(e){document.documentElement.dataset.theme='light';}"
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <AosProvider />
        {children}
      </body>
    </html>
  );
}
