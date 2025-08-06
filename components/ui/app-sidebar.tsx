'use client'

import { FolderOpenDot, ChartSpline, Home, HandHeart, MailPlus } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ThemeToggle } from "./theme-toggle"
import { useSidebar } from "@/components/ui/sidebar"

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
    picture: "tamu_acceptance.jpg",
  },
  {
    title: "Experience",
    url: "experience",
    icon: ChartSpline,
    picture: "tamu_acceptance.jpg",
  },
  {
    title: "Projects",
    url: "projects",
    icon: FolderOpenDot,
    picture: "tamu_acceptance.jpg",
  },
  {
    title: "Service",
    url: "service",
    icon: HandHeart,
    picture: "tamu_acceptance.jpg",
  },
  {
    title: "Contact",
    url: "contact",
    icon: MailPlus,
    picture: "",
  },
]

export function AppSidebar() {
  const { open } = useSidebar()
  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg justify-center">Katelyn M. L. Nguyen</SidebarGroupLabel>
          <br/>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-auto text-xl hover:text-3xl transition-all duration-300 ease-in-out">
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                  {/* <img src={item.picture}></img> */}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          <br/>
                { open && <ThemeToggle /> }
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}