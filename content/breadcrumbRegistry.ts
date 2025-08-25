// export const experienceBreadcrumbs = [
//   { label: 'Home', href: '/' },
//   { label: 'Experience', href: '/experience' },
//   { label: 'HP Inc.', href: '/experience/HPInc' },
//   { label: 'MS Directional', href: '/experience/MSDirectional' },
//   { label: 'Texas A&M', href: '/experience/PeerTeacher' },
// ];

// export const leadershipBreadcrumbs = [
//   { label: 'Home', href: '/' },
//   { label: 'Leadership', href: '/leadership' },
//   { label: 'IEEE-HKN', href: '/leadership/HKN' },
//   { label: 'VSA', href: '/leadership/VSA' },
// ];

// export const breadcrumbRegistry: Record<string, { label: string; href: string }[]> = {
//   "/experience": experienceBreadcrumbs,
//   "/leadership": leadershipBreadcrumbs,
//   // Add more as needed
// };


import { BreadcrumbNode } from "@/types/types"

export const breadcrumbRegistry: { [base: string]: BreadcrumbNode } = {
  "/experience": {
    label: "Experience",
    href: "/experience",
    children: [
      { label: "Paycom", href: "/experience/Paycom" },
      { label: "HP Inc.", href: "/experience/HPInc" },
      { label: "MS Directional", href: "/experience/MSDirectional" },
      // Add more subpages here
    ],
  },
  "/leadership": {
    label: "Leadership",
    href: "/leadership",
    children: [
      { label: "IEEE-HKN", href: "/leadership/HKN" },
      { label: "VSA", href: "/leadership/VSA" },
      // Add more subpages here
    ],
  },
  "/projects": {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "XycLOps", href: "/projects/XycLOps" },
      { label: "Digital Battleship", 
        href: "/projects/digitalBattleship", 
        children: [
          { label: "Discord Threads", href: "/projects/digitalBattleship/discordThreads" },
        ]
       },
      { label: "Point of Sales System", href: "/projects/POS" },
      { label: "Personal Website", href: "/projects/personalWebsite" },
      { label: "License Manager System & Inventory Manager System", href: "/projects/LicensingInventory" },
      // Add more subpages here
    ],
  },
  // Add more sections here
};
