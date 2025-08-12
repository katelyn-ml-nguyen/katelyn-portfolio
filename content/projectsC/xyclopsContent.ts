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
        // text: "We created a circuit optimization tool that integrates Xyce, an open-source circuit simulator made by Sandia National Laboratories, with a robust optimization and user-friendly GUI to help streamline the analog circuit design process. "
        text: "Designing analog circuitry is a time-consuming and tedious process. "
        + "Sandia National Laboratories has created a software, Xyce, which is capable of simulating large scale circuits effectively; however, it lacks support for multi-variable optimization. "
        + "We created XycLOps (Xyce-Linked Optimizer), a software tool integrating Xyce with a robust optimization engine and user-friendly GUI would greatly streamline the circuit design process."
        + "XycLOps itself is also free and open-source, and is compilable into a single executable, allowing it to be easily distributable. ",
      },
      {
        type: "paragraph",
        text: "This tool provides a unified interface between a graphical circuit design software, the Xyce circuit simulator, and an optimization engine. "
        + "It accomplishes this by extracting circuit netlists, parsing circuit components, calling Xyce subprocesses, and optimizing part values with least squares regressions to align with user input. ",
      }
    ],
  },
  {
    value: "item-2",
    title: "The Development Process",
    content: [
      {
        type: "subtitle",
        text: "Meeting Structure",
      },
      {
        type: "paragraph",
        text: "Our team held scrum meetings three times a week, plus a weekly meeting with the instructors to stay aligned with course content, and a weekly meeting with our sponsor to stay aligned with sponsor requirements."
        + "I typically took notes about each of our meetings and maintained evolving documentation (Please see the 'Additional Project Resources' sections and locate the 'Weekly Progress Report' link!).",
      },
      {
        type: "subtitle",
        text: "About our Meetings",
      },
      {
        type: "paragraph",
        text: "On Mondays, Wednesdays, and Fridays, our team met up in-person to discuss what we will go over in the meeting, what we had accomplished since we last met, whether or not we completed our tasks from the previous scrum meeting, our goal for the upcoming days, and the newest assignments for each team member. "
        + "We typically either met up in the Zachry Engineering Building (ZACH), at one of our apartment's study lounges, or at the Engineering Activities Buildings (EAB-A). ",
      },
      {
        type: "paragraph",
        text: "On Fridays, we participated in short in-person meetings with our instructors in the EAB-A building. We typically went over course-related requirements-- things we needed complete in order to pass the class and graduate.",
      },
      {
        type: "paragraph",
        text: "Also on Fridays, our team met up with our sponsor over zoom. We had a bank of questions regarding our project requirements that accumulated throughout the week and utilized this time to get insights from our sponsor. He would also provide us valuable resources that would help in our development process, such as real circuit designs Sandia National Laboratories uses in production.",
      },
      
      {
        type: "subtitle",
        text: "Agile and Waterfall",
      },
      {
        type: "paragraph",
        text: "Our team utilized a combination of elements from different development methodology such as Agile and Waterfall. We had a designated scrum master and divided our timeline into sprints, while also setting our initial sprint to be pure planning, designing, and requirements outlining.",
      },
      {
        type: "paragraph",
        text: "Since we knew the rough timeline we had available until our project showcases (which would occur a couple weeks prior to final exams and graduation), we had three total sprints. ",
      },
      
      {
        type: "subtitle",
        text: "Sprints",
      },
      {
        type: "paragraph",
        text: "Sprint 1 consisted of research to help us gain insights about what our tech stack should be, initialization of classwork items such as reports and documents, and setting up our meeting schedule between all the necessary party members."
        + "We also utilized this time to set up our sprint backlog of all the tasks we needed to complete. "
        + "", // TODO: FINISH WRITING ABOUT THE SPRINT BREAKDOWN
      },
      {
        type: "paragraph",
        text: "Sprint 2 saw ",
      },
      {
        type: "paragraph",
        text: "Sprint 3 saw ",
      },
      
      {
        type: "subtitle",
        text: "Tools Used",
      },
      {
        type: "paragraph",
        text: "We used Sandia National Laboratories' open-source circuit simulator Xyce. We coded largely in Python, using it for both our front- and back-ends. More specifically, we used Tkinter for our front-end UI development, and the SciPy library's algorithms for optimization.",
      },
      {
        type: "paragraph",
        text: "I would also like to note that we did not use machine learning algorithms for circuit optimization. We used SciPy's dogbox method for minimization within their least squares and interpolation algorithms.",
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
        href: "https://docs.google.com/presentation/d/1u8NW42FTFYZRT75kESCqeuQM83_ZrmoW/edit?usp=sharing&ouid=100400106927619132279&rtpof=true&sd=true",
      },
      {
        type: "link",
        text: "Demo Video",
        href: "https://drive.google.com/file/d/1M_sv_bApVG55YR2vqh-rWqJ2fyWJ0a0e/view?usp=drive_link",
      },
      {
        type: "link",
        text: "Project Report",
        href: "https://drive.google.com/file/d/1PBvKULrQyHbyncvYPYCDkV2vuuHveak4/view?usp=sharing",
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