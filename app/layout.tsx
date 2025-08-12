import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";
import LayoutContent from "./layoutContent";
import SiteFooter from "@/components/SiteFooter";

import KatelynLogo from '@/public/k_logo_black_bgr-removebg-preview.ico'

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "700"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Katelyn M. L. Nguyen",
  description: "Personal Portfolio",
  icons: {
    // icon: 'linktree_logo_resume.png',
    icon: 'k_logo_black_bgr-removebg-preview.ico',
  },
  // icons: [
  //   {
  //     rel: 'icon',
  //     url: '/linktree_logo_resume.png',
  //     media: '(prefers-color-scheme: light)',
  //   },
  //   {
  //     rel: 'icon',
  //     url: '/linktree_logo_resume.png', /**TODO: Update this logo once i can make it white with transparent background */
  //     media: '(prefers-color-scheme: dark)',
  //   },
  // ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${firaCode.variable}`}>
        <LayoutContent>{children}</LayoutContent>
        {/* <SiteFooter/> */}
      </body>
    </html>
  );
}
