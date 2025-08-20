"use client"

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import ConfettiButton from "./ConfettiButton"

export function SidebarTopBar() {
  const { state, isMobile } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <div className="fixed top-0 left-0 z-40 w-full bg-[#DADAE8] dark:bg-[#7BBBC7] pr-4 pl-3 py-1 flex items-center justify-between">
      {/* pr-4 pl-3 py-2  */}
      <SidebarTrigger className="dark:cyan-700" />
        
      {/* {(isCollapsed || isMobile) && ( */}
        <div className="flex items-center gap-2">
          <div className="font-semibold text-lg dark:text-cyan-800"><ConfettiButton text="Katelyn M. L. Nguyen"/></div>
          <a href="/"><img src="/website_logos/KN-circle-logo-black-transparent.png" alt="KN Logo" className="h-6 w-6 block dark:hidden" /> </a>
          <a href="/"><img src="/website_logos/KN-circle-logo-blue-transparent.png" alt="KN Logo" className="h-6 w-6 hidden dark:block" /> </a>
          {/* TODO: need to make a dark mode logo... and make both logos have transparent backgrounds */}
        </div>
      {/* )} */}
    </div>
  )
}
