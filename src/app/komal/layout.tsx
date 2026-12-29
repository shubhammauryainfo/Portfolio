import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

const dancingScript = localFont({
  src: "../../../public/assets/fonts/DancingScript-Medium.ttf",
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "For Komal ❤️ | Happy Raksha Bandhan",
  description: "A little collection of memories, madness and wishes for Komal. ❤️",
  robots: {
    index: false,
    follow: false
  }
};

export default function KomalLayout({ children }: { children: ReactNode }) {
  return <div className={dancingScript.variable}>{children}</div>;
}
