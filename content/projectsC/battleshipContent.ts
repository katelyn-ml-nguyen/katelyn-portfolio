export const battleship_images = [
    {
        description: "XycLOps presentation at the Student Engineers' Council's Engineering Project Showcase!",
        url: '/xyclops_images/xyclops-presentation-day-1.png',
    },
];


export const discordThread = [
  { subtitle: 'documentation completed', text: 'completed BOM and workplan. We plan on ordering parts soon, as soon as the BOM is approved.', date: 'Sep 28', side: 'right' },
  { subtitle: 'parts ordered', text: 'during normal lecture time: ordered most of the parts. updated the BOM with whether or not we placed the order, who placed the order, expected delivery date, and links to PDFs of our receipts (only visible to Dr. Liu and our group members due to the inclusion of some confidential personal information)', date: 'Sep 30', side: 'right' },
  { subtitle: 'parts ordered', text: 'ordered 8 position rotary switches', date: 'Oct 2', side: 'right' },
  { subtitle: 'completed and uploaded block diagram of our system ', image: '/battleship_images/discordThreads_images/10_10_block_diagram.png', date: 'Oct 10', }
]; //MAYBE TODO: finish recreating the discord thread. it looks ugly right now and might not be worth the work. couldn't get the subtitles to show up properly either. 


import { SubpageAccordionItemType } from "@/types/types";

export const battleshipContent: SubpageAccordionItemType[] = [
  {
    value: "item-1",
    title: "What is Digital Battleship?",
    content: [
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "subtitle",
        text: "Course Requirements",
      },
      {
        type: "paragraph",
        text: "This project was done for my CSCE 462 Microcomputer Systems class taught by Dr. Jyh Liu. "
        + "In order to pass the class, we were required to design a project that had hardware, software, and physical components. "
        + "", //TODO: FINISH THIS PAGE OF BATTLESHIP CONTENT
      },
    ],
  },
  {
    value: "item-2",
    title: "The Development Process",
    content: [
      {
        type: "subtitle",
        text: "Project Proposal Documentation",
      },
      {
        type: "paragraph",
        text: "In order to begin working on our project idea, we had to first make a concise, one-page project proposal, which our professor called a 'One-Pager'. "
        + "We were tasked with keeping the content as technical and precise as we could. "
        + "Once the one-page was approved, we were tasked with expanding upon it in further detail in a Work Plan document. "
        + "The Work Plan also included a Bill Of Materials (BOM) that must also be approved in order for us to receive a reimbursement from the Computer Engineering department. ",
      },
      {
        type: "link",
        text: "One-Pager",
        href: "https://docs.google.com/document/d/1mqnCADMQOZPg9H7EOZeQ7f17QZxAvbJC/edit?usp=sharing&ouid=100400106927619132279&rtpof=true&sd=true",
      },
      {
        type: "link",
        text: "Work Plan",
        href: "https://docs.google.com/document/d/1hinJUnV21lgtDVvjDS5sUbA1YxahyI9h/edit?usp=sharing&ouid=100400106927619132279&rtpof=true&sd=true",
      },
      {
        type: "link",
        text: "Bill of Materials Sheet",
        href: "https://docs.google.com/spreadsheets/d/1yM0EJl83_a7dyZQIwtyAcDLX0oKKryALxdhJEQiyrNU/edit?usp=sharing",
      },
      {
        type: "link",
        text: "Bill of Materials Document",
        href: "https://docs.google.com/document/d/1jvwsJlC5EBEBVixF6hTnQEsf5i-d-cS8/edit?usp=sharing&ouid=100400106927619132279&rtpof=true&sd=true",
      },
      {
        type: "subtitle",
        text: "Discord Thread Updates",
      },
      
      {
        type: "paragraph",
        text: "Our professor kept track of our outside-of-class progress by having us message our updates within a thread on our classroom Discord server. I kept a record of all our messages in the document linked below. ",
      },
      {
        type: "link",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      
      {
        type: "subtitle",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      
      {
        type: "subtitle",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
      {
        type: "paragraph",
        text: "",
      },
    ],
  },
  {
    value: "item-3",
    title: "My Contribution",
    content: [
      {
        type: "subtitle",
        text: "Sprint 1 Tasks",
      },
      {
        type: "paragraph",
        text: "Sprint 1 largely consisted of us doing high-level research to find outside resources that would help us with our project, as well as outline our backlog. "
        + "A few of the things I worked on with the team were: a project proposal, a literary exploration to find outside resources, documented team meetings, contributed to our final project report (which we had started at the very beginning of the project timeline), created user stories, prototyped the application design, how users would interact with it, and how the back-end should function, and made a product backlog. "
        + "Some of my individual tasks included: front-end for variable selection page, connect Xyce parsed class from back-end to the front-end, complete variable selection functionality with class. "
        + "I was also tasked with adding functionality to the Optimization Window for Curve Fitting, including allowing the user to input functions such as linear, heaviside, and custom piecewise functions. ",
      },
      {
        type: "subtitle",
        text: "Sprint 2 Tasks",
      },
      {
        type: "paragraph",
        text: "I spent much of Sprint 2 either reviewing others' merge requests, conducting user studies, ", //TODO: FINISH WRITING MY TASKS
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
        type: "subtitle",
        text: "Presentation Materials"
      },
      {
        type: "link",
        text: "Final Presentation Slideshow",
        href: "https://docs.google.com/presentation/d/1WvAlywNbBmLIW2rLJGiBXCnZTRvw6pos8c7uceH3OcU/edit?usp=sharing",
      },
      {
        type: "link",
        text: "Project Report",
        href: "https://docs.google.com/document/d/1ScqpzgBxtrUW6345zM8JWQdqTwTJbkjvDjBuADLDge4/edit?usp=sharing",
      },
      
      {
        type: "subtitle",
        text: "Project Development"
      },
      {
        type: "link",
        text: "Weekly Progress Report",
        href: "https://docs.google.com/document/d/1b5OrinJAGZJZOmwto-Sf0ateSnzX2kteqpa-QQ_LN2s/edit?usp=sharing",
      },
      {
        type: "link",
        text: "Weekly Individual Contribution Report",
        href: "https://docs.google.com/document/d/1Dkmhjfh3t9ROtVfgj5yQ6HN-HZBlPbXa2QfmqCz727E/edit?usp=sharing",
      },
      {
        type: "subtitle",
        text: "Code"
      },
      {
        type: "link",
        text: "GitHub Repository",
        href: "https://www.google.com/url?q=https://github.com/jnuccitelli/csce483CapstoneSpring2025&sa=D&source=editors&ust=1754947637837106&usg=AOvVaw2RI8H7dpLW0UxBL4OANSjn",
      },
      {
        type: "link",
        text: "Code Overview and Explanations",
        href: "https://drive.google.com/file/d/1jBP2sN03W8N1d1RQ6MeT7Jp5oN6vsYIv/view?usp=sharing",
      },
      {
        type: "subtitle",
        text: "User Manual"
      },
      {
        type: "link",
        text: "Distributable Executable User Manual",
        href: "https://drive.google.com/file/d/1FGTWJNTMGUBICYK9jrX3-oK-4H-yAzYQ/view?usp=drive_link",
      },
      {
        type: "subtitle",
        text: "Future Implementations"
      },
      {
        type: "link",
        text: "The Future of XycLOps",
        href: "https://drive.google.com/file/d/1_LMZz1YEIMcMrpzvhpL507wG5dhj6KQi/view?usp=drive_link",
      },
    ],
  },
];