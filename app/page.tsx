'use client'
import React, { useState } from "react"

import { homeContent } from "@/content/homeContent";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";


export default function Home() {
  return (
    <div>
        <div className="h-150 bg-cover bg-bottom
        md:h-200 p-8 md:bg-cover md:bg-bottom
        flex flex-col text-right justify-end bg-cyan-300/50 " style={{ backgroundImage: `url('kyle_field_blue_transparent.png')` }}>
          <h1 className="text-slate font-semibold text-white md:text-8xl text-5xl ">Katelyn</h1>
          <h1 className="text-slate font-semibold text-white md:text-8xl text-5xl ">Nguyen</h1>
        </div>


      <br/><br/>
      <h1 className="text-slate font-semibold text-cyan-600 md:text-5xl text-3xl m-20 dark:text-cyan-300">Welcome!</h1>
      <Accordion className="mx-auto md:max-w-5xl max-w-sm p-5" type="multiple">
        {homeContent.map((item) => (
            <AccordionItem value={item.index} key={item.index}>
            <AccordionTrigger className="text-xl">{item.title}</AccordionTrigger>
            <AccordionContent>
                {item.paragraphs.map((para, i) => (
                <p key={i} className="mb-4">
                    {para}
                </p>
                ))}
                {item.image && (
                <img
                    src={item.image.imageFile}
                    alt={item.image.imageAltText}
                    className="max-w-[200px] mx-auto mt-4"
                />
                )}
            </AccordionContent>
            </AccordionItem>
        ))}
      </Accordion>
      <h1 className="text-slate font-semibold text-cyan-600 md:text-5xl text-3xl m-20 dark:text-cyan-300">Resume</h1>
      <iframe src="katelyn_nguyen_resume_20250716.pdf" className="mx-auto md:w-6/10 min-h-100 p-5"></iframe>
      <h1 className="text-slate font-semibold text-cyan-600 md:text-5xl text-3xl m-20 dark:text-cyan-300">Unofficial Transcript</h1>
      <iframe src="katelyn_nguyen_unofficial_transcript_20250825.pdf" className="mx-auto md:w-6/10 min-h-100 p-5"></iframe>
    </div>
  );
}




