import * as React from "react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
    

    <div className="flex flex-col text-right justify-end bg-cyan-300/50 h-200 p-8 
    bg-cover bg-bottom" style={{ backgroundImage: `url('kyle_field_blue_transparent.png')` }}>
    <h1  className="mt-auto mb-auto
      text-6xl md:text-7xl text-center
      transition-all duration-300 ease-in-out 
      font-semibold 
      animate-pulse-text hover:scale-110
      bg-gradient-to-r bg-clip-text text-transparent 
      from-sky-200 via-cyan-300 to-purple-500 
      max-w-full">
      {/* drop-shadow-[0_0_6px_white]"> */}
        H O W D Y ! ! !</h1>
      <h1 className="text-slate font-semibold md:text-9xl text-5xl ">Katelyn</h1>
      <h1 className="text-slate font-semibold md:text-9xl text-5xl ">Nguyen</h1>
    </div>

    


    {/* <Card className="flex justify-center content-center w-100 m-2">
      <CardHeader>
        <CardTitle className="text-xl">
          H O W D Y !
        </CardTitle>
      </CardHeader>
      <CardContent> My name is Katelyn M. L. Nguyen<br/><br/>
      <CardAction className="rounded-md justify-content:flex=start">
        <Button  variant={"outline"}><a href="https://linktr.ee/katelyn.ml.nguyen" target="_blank">Visit my Linktree!</a></Button>
      </CardAction>
      </CardContent>
    </Card>

    <Card className="w-100 m-2">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
        <CardAction>Card Action</CardAction>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card> */}
    <br/><br/>

    <Accordion className="mx-auto max-w-200 p-5" type="multiple" >{/*collapsible*/}
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl ">Introduction</AccordionTrigger>
        <AccordionContent>
          <p>
            Howdy!
          </p><br/>
          <p>
            My name is Katelyn and I am a proud member of the fighting Texas Aggie class of 2025! WHOOP!
            I am a Texas A&M University College Station alumna with a Bachelor's Degree in Computer Engineering and a minor in Mathematics. 
          </p><br/>
          <p>
            Outside the classroom, I was involved in several organizations, including HKN-IEEE honor society for computer and electrical engineers, Vietnamese Student Association, Philippine Student Association, Society of Asian Scientists and Engineers, and Aggie Women in Computer Science. 
            I also love spending my free time dancing, playing Minecraft, solving nonogram puzzles, designing Instagram stories on Canva, and playing LinkedIn games!
          </p><br/>

          <img className="max-w-50 mx-auto" src="tamu_acceptance.jpg"></img>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-xl ">Why Computer Engineering?</AccordionTrigger>
        <AccordionContent>
          <p>
            I decided to pursue a degree in Computer Engineering because I have always been fascinated with the inner workings of electronic devices my dad helped foster within me. 
            As a kid, I got to spend some of my dad's extra vacation days messing around with junk from all over the house. 
            I loved dismantling old toys and electronics to hands-on experience with their components and learning how they functioned. 
            I was especially intrigued by the complexity and abstractness between hardware and code that powered these devices and I hope to continue to deepen my understanding by pursuing careers in this field.
          </p><br/>
          <p>
            Before my junior year of high school, I had no idea there was a major that combined both the hardware and software aspects of technology I had grown fond of. 
            Once I learned that the computer engineering field perfectly aligned with my interests, I've been very passionate about this degree. 
            This major allows me to merge my aptitude for technology with my desire to create and innovate. 
            One day, I hope to work with a tech company and play a role in the creation and testing of devices like laptops to contribute to the constantly evolving field.
          </p><br/>
          <p>
            I love how this program serves to create a foundation of knowledge to help me become better prepared for the increasingly advancing technological world. 
            I can more deeply understand coding and how it truly works while also physically getting my hands on a complex system of wires and components. 
            This major truly envelops my passions into the perfect package for me. 
            It isn't always sunshine and rainbows, though! 
            There have been challenges in my program, especially when the concepts are complex and hard to visualize. 
            However, it is always incredibly rewarding when the concepts finally click after weeks and weeks of studying and tutorials.
          </p><br/>
          <p>
            I believe my degree in Computer Engineering aligns perfectly with my career aspirations. 
            I aim to work at the intersection of software and hardware development, contributing to innovative technological solutions. 
            This program equips me with the knowledge and skills required to excel in the rapidly evolving tech industry. 
            As I progress in my studies, I am confident that I am building a strong foundation to pursue a fulfilling career where I can continue to explore my passion for electronics and computing.
          </p><br/>

          <img className="max-w-50 mx-auto" src="future_career.png"></img>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className="text-xl ">My Career Goals</AccordionTrigger>
        <AccordionContent>
          <p>
            With technology growing rapidly, I aspire to utilize my education and skills to become a key component in the industry. 
            In the immediate future, my objective is to secure full-time jobs that will afford me genuine, hands-on technical experience. 
            This is not solely about acquiring skills, but also an opportunity for self-discovery. 
            I hope to truly identify my strengths, discern optimal work environments, and immerse myself in diverse cultures and cityscapes. 
          </p><br/>
          <p>
            Looking ahead, my overarching goal is to achieve success in any reputable company. 
            I aspire to be proud of the work I do and find joy in contributing to meaningful and impactful projects.
          </p><br/>

          {/* <br/><br/>For this upcoming summer specificially, my goal is to obtain a full-time internship in areas relating to either software or hardware. */}

          <img className="max-w-50 mx-auto" src="future_career.png"></img>
        </AccordionContent>
      </AccordionItem>
    </Accordion>

</div>
  );
}




