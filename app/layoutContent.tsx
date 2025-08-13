'use client'

import { useEffect, useState } from 'react'
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/ui/app-sidebar"
import AnimatedIntro from '@/components/ui/animations/AnimatedIntro'

import SiteFooter from "@/components/SiteFooter"
import { SidebarTopBar } from '@/components/TopBar';

export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro")
    if (hasSeenIntro) {
      setShowContent(true)
    }
  }, [])

  const handleIntroComplete = () => {
    sessionStorage.setItem("hasSeenIntro", "true")
    setShowContent(true)
  }

  return (
    <>
      {!showContent && <AnimatedIntro onComplete={handleIntroComplete} />}

      {showContent && (
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            
            {/* <div className='z-100'> */}
            <AppSidebar />
            {/* </div> */}


            {/* Mobile Footer inside Sidebar */}
            {/* <div className="block md:hidden px-4 py-6">
              <SiteFooter />
              </div> */}

            <main className="w-full">
              <SidebarTopBar />
              {/* <SidebarTrigger /> */}

              {/* Your original children layout stays untouched */}
              {children}

              {/* Desktop Footer centered to content */}
              <div className="hidden md:block mt-10 max-w-4xl mx-auto px-4">
                <SiteFooter />
              </div>
            </main>
          </SidebarProvider>
        </ThemeProvider>
      )}
    </>
  )
}
