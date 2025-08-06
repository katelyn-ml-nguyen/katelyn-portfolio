import * as React from "react"

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";

export default function Projects() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>XycLOps: Xyce-Linked Circuit Optimizer</CardTitle>
        <CardDescription>
          <i>Sponsoring Company: Sandia National Laboratories</i><br/>
        </CardDescription>
        <CardAction>January 2025 - May 2025</CardAction>
      </CardHeader>
      <CardContent>
        <ul>
          <li>• Collaborated weekly with our sponsor to integrate their open-source circuit simulator tool, Xyce</li>
          <li>• Designed an open-source, deployable circuit optimization tool to streamline the analog circuit design process using Python</li>
          <li>• Engaged in a hybrid Spiral-Agile software development strategy, and directed UI improvement user studies</li>
          <li>• Conducted performance analyses; found that some circuits with 3-5 parameters saw a decrease of solve time of up to 83%</li>
        </ul><br/>
        
        <Accordion
          type="single"
          collapsible
          className="w-full"
          defaultValue="item-1"
          >
        <AccordionItem value="item-1">
            <AccordionTrigger>What is XycLOps?</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                
              </p><br/>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>The Development Process</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>

              </p><br/>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>My Contribution</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                
              </p><br/>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>Poster</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <img src={"sandia-xyclops-poster.png"}></img>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
              <AccordionTrigger>Additional Project Resources</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  
                </p><br/>
              </AccordionContent>
            </AccordionItem>
        </Accordion>


      </CardContent>
      <CardFooter>
        <p><b>Credits</b><br/>
        <i>Sponsor: Dr. Matthew McDonough</i><br/>
        <i>Instructors: Dr. Paul Taele, Spencer Cho</i><br/>
        <i>Team Members: Zeina Abu Ghosh, Aidan Cisneros, Brandon Cisneros, Katelyn Nguyen, Joseph Nuccitelli, David Vanderklay</i><br/>
        </p>
      </CardFooter>
    


    </Card>
  );
}




