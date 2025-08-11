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

export const breadcrumbRegistry: {
  [base: string]: {
    label: string;
    crumbs: { label: string; href: string }[];
  };
} = {
  "/experience": {
    label: "Experience",
    crumbs: [
      { label: "Paycom", href: "/experience/Paycom" },
      { label: "HP Inc.", href: "/experience/HPInc" },
      { label: "MS Directional", href: "/experience/MSDirectional" },
      // Add more subpages here
    ],
  },
  "/leadership": {
    label: "Leadership",
    crumbs: [
      { label: "IEEE-HKN", href: "/leadership/HKN" },
      { label: "VSA", href: "/leadership/VSA" },
      // Add more subpages here
    ],
  },
  "/projects": {
    label: "Projects",
    crumbs: [
      { label: "XycLOps", href: "/experience/XycLOps" },
      { label: "Digital Battleship", href: "/experience/digitalBattleship" },
      { label: "Point of Sales System", href: "/experience/POS" },
      { label: "License Manager System & Inventory Manager System", href: "/experience/LicensingInventory" },
      // Add more subpages here
    ],
  },
  // Add more sections here
};
