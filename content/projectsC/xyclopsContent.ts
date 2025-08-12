export const xyclops_images = [
    {
        description: "XycLOps team lunches!",
        url: '/xyclops_images/xyclops-lunches.png',
    },
    {
        description: "XycLOps team with our sponsor (top image) and our instructor (bottom image)!",
        url: '/xyclops_images/xyclops-sponspor-instructor.png',
    },
    {
        description: "XycLOps presentation at the Computer Science & Computer Engineering Industry Capstone Expo.",
        url: '/xyclops_images/xyclops-presentation-day-1.png',
    },
    // {
    //     description: "XycLOps presentation at the Student Engineers' Council's Engineering Project Showcase!",
    //     url: '/xyclops_images/xyclops-presentation-day-2.png',
    // },
];

export type AccordionBlock = {
  type: "paragraph" | "subtitle" | "image" | "link";
  text: string;
  href?: string; // the "?" makes it optional! I'm only using href for "link" types
};

export type AccordionItemType = {
  value: string;
  title: string;
  content: AccordionBlock[];
};

export const xyclopsContent: AccordionItemType[] = [
  {
    value: "item-1",
    title: "What is XycLOps?",
    content: [
      {
        type: "paragraph",
        text: "Out of 180 total interns, I was one of the three summer interns within the Firmware department of the Commercial PCs and Display Solutions organization.",
      },
    ],
  },
  {
    value: "item-2",
    title: "The Development Process",
    content: [
      {
        type: "paragraph",
        text: "Out of 180 total interns, I was one of the three summer interns within the Firmware department of the Commercial PCs and Display Solutions organization.",
      },
    ],
  },
  {
    value: "item-3",
    title: "My Contribution",
    content: [
      {
        type: "paragraph",
        text: "Out of 180 total interns, I was one of the three summer interns within the Firmware department of the Commercial PCs and Display Solutions organization.",
      },
    ],
  },
  {
    value: "item-4",
    title: "Poster",
    content: [
      {
        type: "image",
        text: "/xyclops_images/sandia-xyclops-poster.png",
      },
    ],
  },  
  {
    value: "item-5",
    title: "Additional Project Resources",
    content: [
      {
        type: "paragraph",
        text: "xyclops_images/sandia-xyclops-poster.png",
      },
    ],
  },
];