export const ms_images = [
  {
    description: "Top: The 2024 summer intern cohort. There were 180 of us! \nBottom: My coworkers in the firmware department.",
    url: '/hp_images/hp-interns-and-team.png',
  },
]

// content/accordionContent.ts

export type AccordionBlock = {
  type: "paragraph" | "subtitle" | "image";
  text: string;
};

export type AccordionItemType = {
  value: string;
  title: string;
  content: AccordionBlock[];
};

export const msContent: AccordionItemType[] = [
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
        + "On Wednesdays, we would often have visitors from the main headquarters! "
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
        text: "MS Directional's main headquarters is located up in Conroe, TX. "
        + "On Wednesdays, we would often have visitors from the main headquarters! "
        + "MS Directional was also under the ownership of Patterson UTI. "
        + "At MS Directional, the main objective was the provide directional drilling services and the related products.",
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