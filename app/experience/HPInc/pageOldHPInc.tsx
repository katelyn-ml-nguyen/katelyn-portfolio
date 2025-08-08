'use client'
import * as React from "react"

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const hp_images = [
  {
    description: "Top: The 2024 summer intern cohort. There were 180 of us! \nBottom: My coworkers in the firmware department.",
    url: '/hp_images/hp-interns-and-team.png',
  },
  {
    description: "Top: All of the interns in the Commercial PCs and Display Solutions organization. \nBottom: Women of the Commercial PCs and Display Solutions on National Women's Day.",
    url: '/hp_images/hp-commercial-interns-and-women.png',
  },  
  {
    description: "HP-sponsored Houston Astros baseball game.",
    url: '/hp_images/hp-astros.png',
  },
  {
    description: "Me with the HP logo!",
    url: '/hp_images/hp-picture-with-logo.png',
  },
  {
    description: "Fun hangouts with my fellow interns outside of the workplace.",
    url: '/hp_images/hp-intern-fun.png',
  },
  {
    description: "Intern girl hangouts!",
    url: '/hp_images/hp-intern-girls.png',
  },
  {
    description: "HP interns' final presentation fair.",
    url: '/hp_images/hp-presentation.png',
  },
  {
    description: "I was voted as the 'Most Outgoing' by my fellow interns!",
    url: '/hp_images/hp-award.png',
  },
]

export default function HPInc() {
  return (
    <>
    <Accordion className="mx-auto max-w-200 p-5" type="multiple" >{/*collapsible*/}
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-xl ">My Place in HP Inc.</AccordionTrigger>
        <AccordionContent>
          <p>
            Out of 180 total interns, I was one of the three summer interns within the Firmware department of the Commercial PCs and Display Solutions organization.
          </p><br/>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className="text-xl ">Everything Else I did at HP</AccordionTrigger>
        <AccordionContent>
          <b>
            Table Tennis Tournament
          </b><br/><br/>
          <p>
            With the help from my fellow Firmware intern, Ismail, we put together a table tennis tournament! 
            We had 32 interns, contractors, and full-time employees from all over HP Inc. compete over the course of 7 weeks to determine a table tennis champion! 
            We had made flyers to advertise our tournament, created sign up sheets, and distributed emails throughout the company.
            We printed posters displaying the bracket timeline, describing the window of days in which games should be played, as well as displaying the current bracket winners.
            At the end of the tournament, we had a large crowd coming to watch the final showdown!
            After the winner was determined, we held a celebratory catered lunch for all of the participants, as well as presented the prizes to our winner and runner up.
          </p><br/>
          <p>
            This experience had not only allowed me to bring people from all over the company together, but it also allowed me to host events on a very different scale than I was used to in college. 
            I felt greatly encouraged to bring my networking and digital design skills to a very new environment. 
            Even though I was pulling off an event in a setting where people were typically siloed and independent from one another, I received a lot of great feedback! 
            Many people came to tell us that they finally got to meet the people sitting a few desks away, or finally got to meet the faces behind the Teams profile picture.
            It was a TON of fun and I highly encourage everyone to reach out to either find opportunities to join in on, or create them if there are none to be found!
            I would love to continue making more opportunities to build community in the workplace.
          </p><br/>

          <b>
            Asian Pacific Islander Business Resource Group
          </b><br/><br/>
          <p>
            I had wanted to reach out to the leaders of the API BRG to see how I could more deeply participate in their events and planning, but they ended up coming to me! 
            My manager had let the API BRG chairs know about my interest in spreading Asian cultural awareness and got them to set up a lunch meet up with me!
            They asked me to help them plan an event catered towards interns, gave me a budget, and let me make decisions for planning a social mingling event.
            I ultimately came up with a boba social, very similar to the ones I participated in and helped plan while I was a part of my university's Vietnamese Student Association (VSA).
            We got 300 boba drinks ordered from a local shop, made flyers, and booked out the large common space in the office.
            We set up a rotational meet and greet where interns sat in groups at various tables, and we invited managers to talk at each of the tables-- althewhile everyone was drinking free boba!
          </p><br/>
          <p>
            I am very grateful to have been presented with the opportunity to bring my VSA event planning, socializing, and culture-spreading skills to HP! 
            This event was extremely reminiscent of my time in my cultural organizations in college! 
            I am so appreciative of how inclusive and helpful the API ERG chairs were! 
            Absolutely a great memory to look back upon.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className="text-xl ">Internship Friendships</AccordionTrigger>
        <AccordionContent>
          <p>
            Since the intern cohort was so large, it was so fun to make friends! 
            We bonded so much over the course of our time at HP and we still keep in touch to this day!
            We often grabbed lunches or dinners together, went to the museum, got boba, went shopping, watched movies, made trips to Bellaire, and just hung out and played games at each others' apartments!
            We grew so close over such a short amount of time, and I'll be forever grateful for the friends my internship exerperience had graciously gifted me.
          </p><br/>
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <Carousel className="size-fit max-w-5/8 md:max-w-100 mx-auto"
    plugins={[
        Autoplay({ playOnInit: true, delay: 5000 })
      ]} 
    opts={{ 
      loop : true 
    }}
    >
      <CarouselContent>
        {hp_images.map((image) => (
          <CarouselItem key={image.description}>
            <div className="">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center"><img className="rounded-md" src={image.url}></img></CardContent>
                <CardFooter className="w-full text-center">{image.description}</CardFooter>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </>
  );
}