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

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
    picture: ""
  },
  {
    title: "Projects",
    url: "projects",
    icon: FolderOpenDot,
  },
  {
    title: "Experience",
    url: "experience",
    icon: ChartSpline,
  },
  {
    title: "Service",
    url: "service",
    icon: HandHeart,
  },
  {
    title: "Contact",
    url: "contact",
    icon: MailPlus,
  },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-base">Katelyn M. L. Nguyen</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover: text-lg">
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <img></img>
            </SidebarMenu>
          </SidebarGroupContent>
          <div className="w-3xs w-full">
                <ThemeToggle/>
            </div>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}