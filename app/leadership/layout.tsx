import React from "react";

import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
// import LayoutContent from "./layoutContent";


// import KatelynLogo from '@/public/k_logo_black_bgr-removebg-preview.ico'
import BreadcrumbNav from '@/components/BreadcrumbNav';


    
export default function LeadershipLayout({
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

