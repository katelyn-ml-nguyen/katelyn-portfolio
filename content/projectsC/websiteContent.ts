export const website_images = [
    {
        description: "XycLOps presentation at the Student Engineers' Council's Engineering Project Showcase!",
        url: '/xyclops_images/xyclops-presentation-day-1.png',
    },
];


import { SubpageAccordionItemType } from "@/types/types";

export const websiteContent: SubpageAccordionItemType[] = [
  {
    value: "item-1",
    title: "My First Front-End Project",
    content: [
      {
        type: "paragraph",
        text: "As part of the first assignment of my Intro to Software Engineering/Programming Studio class, we were tasked with designing and creating a personal portfolio website. "
        + "We only had about two weeks to fully create a navigable website. "
        + "I had ultimately hosted",
      },
      {
        type: "image",
        href: "old_website_home_page.png",
        text: "A screenshot of the home page of my old website.",
      },
    ],
  },
  {
    value: "item-2",
    title: "The Development Process",
    content: [
      {
        type: "subtitle",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
    ],
  },
];