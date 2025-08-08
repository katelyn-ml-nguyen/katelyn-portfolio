'use client'

import { useEffect, useState } from 'react'
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/ui/app-sidebar"
import AnimatedIntro from '@/components/ui/animations/AnimatedIntro'

export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro')
    if (hasSeenIntro) {
      setShowContent(true)
    }
  }, [])

  const handleIntroComplete = () => {
    sessionStorage.setItem('hasSeenIntro', 'true')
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
            <AppSidebar />
            <main className="w-full">
              <SidebarTrigger />
              {children}
            </main>
          </SidebarProvider>
        </ThemeProvider>
      )}
    </>
  )
}
