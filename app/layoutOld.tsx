'use client'

import { useState } from 'react'

import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/ui/app-sidebar"
import "./globals.css";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Label } from "@/components/ui/label"
import AnimatedIntro from '@/components/ui/animations/AnimatedIntro'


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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  const [showContent, setShowContent] = useState(false)


  return (
    <>
      {!showContent && <AnimatedIntro onComplete={() => setShowContent(true)} />}

      {showContent && (

    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${firaCode.variable}`}>
                
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

          <SidebarProvider>
            <AppSidebar/>
            <main className="w-full">
                <SidebarTrigger />
              {children}
            </main>
          </SidebarProvider>
        </ThemeProvider>
        
      </body>
    </html>
      )}
    </>
  );
}
