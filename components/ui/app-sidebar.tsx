'use client'

import { FolderOpenDot, ChartSpline, Home, HandHeart, KeySquare, MailPlus, Puzzle } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ThemeToggle } from "../ThemeToggle"
import { useSidebar } from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import SiteFooter from "../SiteFooter"
import HowdyButton from "../HowdyButton"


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
    url: "/experience",
    icon: ChartSpline,
    picture: "tamu_acceptance.jpg",
    children: [
      {
        title: "HP Inc.",
        url: "experience/HPInc",
        icon: "hp_images/hp_logo.png",
        picture: "hp_images/HP_katelyn.png",
      },
      {
        title: "MS Directional",
        url: "experience/MSDirectional",
        icon: "ms_directional_logo.png",
        picture: "ms_directional_katelyn.png",
      },
      {
        title: "Peer Teacher and Student Assistant",
        url: "experience/PeerTeacher",
        icon: "tamu_logo.png",
        picture: "tamu_logo.png",
      },
    ],
  },
  {
    title: "Leadership",
    url: "/leadership",
    icon: KeySquare,
    picture: "tamu_acceptance.jpg",
  },
  {
    title: "Projects",
    url: "/projects",
    icon: FolderOpenDot,
    picture: "tamu_acceptance.jpg",
  },
  // {
  //   title: "Service",
  //   url: "/service",
  //   icon: HandHeart,
  //   picture: "tamu_acceptance.jpg",
  // },
  // {
  //   title: "Puzzle",
  //   url: "/puzzle",
  //   icon: Puzzle,
  //   picture: "",
  // },
  {
    title: "Contact",
    url: "/contact",
    icon: MailPlus,
    picture: "",
  },
]

export function AppSidebar() {
  const { open } = useSidebar()
  return (
    <Sidebar collapsible="icon" className="pt-10">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex text-lg justify-center dark:text-white">Katelyn M. L. Nguyen</SidebarGroupLabel>
          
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
                
      {/* <div className="w-full"> */}
        { open && <HowdyButton /> }
      {/* </div> */}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="md:hidden">
          <SiteFooter></SiteFooter>
          
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}