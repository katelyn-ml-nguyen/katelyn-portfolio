"use client"

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

export function SidebarTopBar() {
  const { state, isMobile } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <div className="fixed top-0 left-0 z-40 w-full bg-[#DADAE8] dark:bg-[#7BBBC7]  pr-4 pl-3 py-2 flex items-center justify-between">
      <SidebarTrigger className="dark:cyan-700" />
        
      {/* {(isCollapsed || isMobile) && ( */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-lg dark:text-cyan-800">Katelyn M. L. Nguyen</span>
          <a href="/"><img src="/linktree_logo_resume.png" alt="Logo" className="h-6 w-6" /> </a>
          {/* TODO: need to make a dark mode logo... and make both logos have transparent backgrounds */}
        </div>
      {/* )} */}
    </div>
  )
}
