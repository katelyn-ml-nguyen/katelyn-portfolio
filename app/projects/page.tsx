import * as React from "react"

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";

// export default function Projects() {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>XycLOps: Xyce-Linked Circuit Optimizer</CardTitle>
//         <CardDescription>
//           <i>Sponsoring Company: Sandia National Laboratories</i><br/>
//         </CardDescription>
//         <CardAction>January 2025 - May 2025</CardAction>
//       </CardHeader>
//       <CardContent>
//         <ul>
//           <li>• Collaborated weekly with our sponsor to integrate their open-source circuit simulator tool, Xyce</li>
//           <li>• Designed an open-source, deployable circuit optimization tool to streamline the analog circuit design process using Python</li>
//           <li>• Engaged in a hybrid Spiral-Agile software development strategy, and directed UI improvement user studies</li>
//           <li>• Conducted performance analyses; found that some circuits with 3-5 parameters saw a decrease of solve time of up to 83%</li>
//         </ul><br/>
        
//         <Accordion
//           type="single"
//           collapsible
//           className="w-full"
//           >
//         <AccordionItem value="item-1">
//             <AccordionTrigger>What is XycLOps?</AccordionTrigger>
//             <AccordionContent className="flex flex-col gap-4 text-balance">
//               <p>
                
//               </p><br/>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="item-2">
//             <AccordionTrigger>The Development Process</AccordionTrigger>
//             <AccordionContent className="flex flex-col gap-4 text-balance">
//               <p>

//               </p><br/>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="item-3">
//             <AccordionTrigger>My Contribution</AccordionTrigger>
//             <AccordionContent className="flex flex-col gap-4 text-balance">
//               <p>
                
//               </p><br/>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="item-4">
//             <AccordionTrigger>Poster</AccordionTrigger>
//             <AccordionContent className="flex flex-col gap-4 text-balance">
//               <img src={"sandia-xyclops-poster.png"}></img>
//             </AccordionContent>
//           </AccordionItem>
//           <AccordionItem value="item-5">
//               <AccordionTrigger>Additional Project Resources</AccordionTrigger>
//               <AccordionContent className="flex flex-col gap-4 text-balance">
//                 <p>
                  
//                 </p><br/>
//               </AccordionContent>
//             </AccordionItem>
//         </Accordion>


//       </CardContent>
//       <CardFooter>
//         <p><b>Credits</b><br/>
//         <i>Sponsor: Dr. Matthew McDonough</i><br/>
//         <i>Instructors: Dr. Paul Taele, Spencer Cho</i><br/>
//         <i>Team Members: Zeina Abu Ghosh, Aidan Cisneros, Brandon Cisneros, Katelyn Nguyen, Joseph Nuccitelli, David Vanderklay</i><br/>
//         </p>
//       </CardFooter>
    


//     </Card>
//   );
// }


import { projectContent } from "@/content/projectsC/projectContent";
import ResumeCard from "@/components/ui/ResumeCard";

export default function ProjectsPage() {
  return (
    <>
    <div className="md:size-fit md:mx-auto flex flex-col gap-10 p-5">
      {projectContent.map((proj) => (
        <ResumeCard key={proj.index} type="project" data={proj} />
      ))}
      {/* {projectContent.map((proj) => (
        <Card key={proj.index} className="p-4 shadow-md rounded-lg border border-muted">
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg font-semibold">{proj.projectName}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              <div className="pb-3 italic">{proj.sponsor}</div>

              {proj.positionAndDates.map((entry, i) => (
                <div
                  key={i}
                  className="flex flex-col md:flex-row md:justify-between md:items-center my-3 md:my-0"
                >
                  <i className="text-sm">{entry.pos}</i>
                  <i className="text-sm text-muted-foreground md:text-right">{entry.date}</i>
                </div>
              ))}

              {proj.location && (
                <div className="text-xs text-muted-foreground mt-1">{proj.location}</div>
              )}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {proj.bullets.length > 0 && (
              <ul className="list-disc list-inside text-sm text-foreground/80">
                {proj.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              {proj.skills.map((skill, i) => (
                <span
                  key={i}
                  className="skill-bubble"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>

          <CardFooter className="py-2 flex flex-col gap-2 items-start">
            {proj.projectCredits.length > 0 && (
              <div className="text-xs text-muted-foreground space-y-1 text-left">
                {proj.projectCredits.map((credit, i) => (
                  <div key={i}>
                    <b>{credit.title}:</b> {credit.name}
                  </div>
                ))}
              </div>
            )}

            {proj.detailsLink && (
              <a
                href={proj.detailsLink}
                className="text-sm text-violet-500 hover:underline text-left"
              >
                {"> "}Read more about my {proj.projectName} project!
              </a>
            )}
          </CardFooter>
        </Card>
      ))} */}
    </div>
    </>
  );
}




