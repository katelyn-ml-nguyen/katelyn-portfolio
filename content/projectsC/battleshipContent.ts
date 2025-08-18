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
    //   {
    //     type: "link",
    //     text: "Interactive Discord Thread",
    //     href: "/projects/digitalBattleship/discordThreads",
    //     target: "_self",
    //   },
      {
        type: "link",
        text: "Documented Discord Thread",
        href: "https://docs.google.com/document/d/1loZ5OSn4EIN7xhNgw4u3naLddmZ8tG8zt9OWgMxCLS8/edit?usp=sharing"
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
];