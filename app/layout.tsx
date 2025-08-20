import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";
import LayoutContent from "./layoutContent";
import SiteFooter from "@/components/SiteFooter";

import KNLogo from '@/public/website_logos/KN-logo-blue.png'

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
    // icon: '/website_logos/K-circle-logo-black-transparent-small.png',
  },
  
  // icons: [
    // {
    //   url: 'K-circle-logo-black-transparent-small.png',
    //   type: "image/png",
    // },
  // ],

  // icons: [
  //   {
  //     rel: 'icon',
  //     url: 'website_logos/KN-logo-blue.png',
  //     media: '(prefers-color-scheme: light)',
  //   },
  //   {
  //     rel: 'icon',
  //     url: 'website_logos/KN-logo-white.png', /**TODO: Update this logo once i can make it white with transparent background */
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
