import * as React from "react"

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"


export default function Home() {
  return (
    <>
    {/* <Carousel className="size-fit max-w-xs">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel> */}
    
    <div className="md:size-fit md:mx-auto flex flex-col gap-10">
    <Card>
      <CardHeader>
        <CardTitle>HP Inc.</CardTitle>
        <CardDescription>
          <i>Firmware Engineering Summer Intern</i><br/>
        </CardDescription>
        <CardAction className="text-right">Spring, TX<br/><i>May 2024 - Aug 2024</i></CardAction>
        {/* <CardAction><i>Spring, TX</i></CardAction> */}
      </CardHeader>
      <CardContent>
        <ul>
          <li>• Created a command-line security audit tool for CI/CD value streams</li>
          <li>• Worked with GitHub Enterprise API, Python, and Jinja for auditing back-end, as well as HTML and CSS for user interface</li>
          <li>• Increased security auditing in DevSecOps workflows by initiating SSDL discussions and building foundation for the process</li>
          <li>• Evaluated team DevSecOps Maturity Model Competencies, and set long-term goals for improving process maturity levels </li>
          <li>• Utilized Azure DevOps Boards and Pipelines for task division and assignment and test build scheduling</li>
        </ul><br/>
        <div className="flex flex-row gap-3 flex-wrap">
          <div className="skill-bubble">Python</div>
          <div className="skill-bubble">HTML</div>
          <div className="skill-bubble">CSS</div>
          <div className="skill-bubble">Jinja</div>
          <div className="skill-bubble">GitHub Enterprise API</div>
        </div>
      </CardContent>
      <CardFooter>
        <a href="/experience/HPInc" className="text-violet-400/80"><u>{"> "}Read more about my experience at HP Inc.!</u></a>
      </CardFooter>
    </Card>


    <Card>
      <CardHeader>
        <CardTitle>MS Directional</CardTitle>
        <CardDescription>
          <i>Software Engineering Contractor</i><br/>
          <i>Software Engineering Summer Intern</i><br/>
        </CardDescription>
        <CardAction className="text-right">Katy, TX<br/><i>Aug 2023 - May 2024</i><br/><i>May 2023 - Aug 2023</i></CardAction>
        {/* <CardAction><i>Spring, TX</i></CardAction> */}
      </CardHeader>
      <CardContent>
        <ul>
          <li>• Simulated compression algorithms for gamma data using Python to improve data storage, transmission speed, and visualization</li>
          <li>• Improved drilling efficiency by revising C language firmware for the DSP within Measurement While Drilling (MWD) tools</li>
          <li>• Monitored and tested motors for accurate firmware control</li>
          <li>• Created a Licensing Manager and an Inventory Manager for increasing internal company security and for laboratory usage</li>
        </ul><br/>
        <div className="flex flex-row gap-3 flex-wrap">
          <div className="skill-bubble">Python</div>
          <div className="skill-bubble">C</div>
          <div className="skill-bubble">C#</div>
          <div className="skill-bubble">WPF</div>
          <div className="skill-bubble">XAML</div>
          <div className="skill-bubble">MySQL</div>
        </div>
      </CardContent>
      <CardFooter>
        <a href="/experience/MSDirectional" className="text-violet-400/80"><u>{"> "}Read more about my experience at MS Directional!</u></a>
      </CardFooter>
    </Card>


    <Card className="mb-20">
      <CardHeader>
        <CardTitle>Texas A&M Engineering</CardTitle>
        <CardDescription>
          <i>Peer Teacher and Student Assistant</i><br/>
        </CardDescription>
        <CardAction className="text-right">College Station, TX<br/><i>Aug 2022 - Dec 2022</i><br/></CardAction>
        {/* <CardAction><i>Spring, TX</i></CardAction> */}
      </CardHeader>
      <CardContent>
        <ul>
          <li>• Taught freshmen engineering students Python and Spyder Integrated Development Environment</li>
          <li>• Provided open one-on-one mentoring sessions to students seeking additional support outside of lecture </li>
        </ul><br/>
        <div className="flex flex-row gap-3 flex-wrap">
          <div className="skill-bubble">Python</div>
          <div className="skill-bubble">Spyder IDE</div>
        </div>
      </CardContent>
    </Card>
    </div>
    </>
  );
}