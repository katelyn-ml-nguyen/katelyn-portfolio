import React from "react";

import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
// import LayoutContent from "./layoutContent";


import KatelynLogo from '@/public/k_logo_black_bgr-removebg-preview.ico'
import BreadcrumbNav from '@/components/BreadcrumbNav';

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

    
export default function ExperienceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
      <BreadcrumbNav />
      {children}
    </>
    );
}



