export const ms_images = [
  {
    description: "Top: The 2024 summer intern cohort. There were 180 of us! \nBottom: My coworkers in the firmware department.",
    url: '/hp_images/hp-interns-and-team.png',
  },
]

import { SubpageAccordionItemType } from "@/types/types";

export const msContent: SubpageAccordionItemType[] = [
  {
    value: "item-1",
    title: "My Place in MS Directional",
    content: [
      {
        type: "paragraph",
        text: "There were only two summer interns hired within MS Directional! "
        + "I was the only intern at the Katy, TX laboratory. "
        + "I worked under a manager who also oversaw two other full-time electrical and computer engineering employees. ",
      },
      {
        type: "paragraph",
        text: "MS Directional's main headquarters is located up in Conroe, TX. "
        + "On Wednesdays, we would often have coworkers visit from the main headquarters! "
        + "MS Directional was also under the ownership of Patterson UTI. "
        + "At MS Directional, the main objective was the provide directional drilling services and the related products.",
      }
    ],
  },
  {
    value: "item-2",
    title: "My Summer Internship Projects",
    content: [
      {
        type: "subtitle",
        text: "Python Data Visualization",
      },
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "subtitle",
        text: "Embedded Systems MWD Programming",
      },
      {
        type: "paragraph",
        text: "MWD stands for Measurement While Drilling. These are tools that do what the name implies: they take measurements while the rig is running and the drill head is drilling.",
      },
      {
        type: "paragraph",
        text: "Using the C programming language, and with the supervision of my mentor, I looked at legacy code and changed how and when data was pulled from the drill head's environment ",
      },
      {
        type: "subtitle",
        text: "Licensing Manager ",
      },
      {
        type: "paragraph",
        text: "",
      }
    ],
  },
];


// TEMPLATE ===============
//   {
//     value: "item-#",
//     title: "",
//     content: [
//       {
//         type: "subtitle",
//         text: "",
//       },
//       {
//         type: "paragraph",
//         text: "",
//       },
//       {
//         type: "paragraph",
//         text: "",
//       },
//       {
//         type: "subtitle",
//         text: "",
//       },
//       {
//         type: "paragraph",
//         text: "",
//       },
//       {
//         type: "paragraph",
//         text: "",
//       },
//     ],
//   },