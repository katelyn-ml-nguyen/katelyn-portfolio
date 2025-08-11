'use client'
import * as React from "react"

import { xyclops_images, xyclopsContent } from "@/content/projectsC/xyclopsContent.ts";

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import ImageCarousel from "@/components/ui/ImageCarousel";


export default function hpDetails() {
  return (
    <>
    <Accordion className="mx-auto max-w-2xl p-5" type="multiple">
          {xyclopsContent.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="text-xl">{item.title}</AccordionTrigger>
              <AccordionContent>
                {item.content.map((block, i) => {
                  if (block.type === "subtitle") {
                    return (
                      <div key={i} className="mb-4 mt-6">
                        <b>{block.text}</b>
                      </div>
                    );
                  }
                  if (block.type === "paragraph") {
                    return (
                      <p key={i} className="mb-4">
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === "image") {
                    return (
                        <img key={i} className="" src={block.text}></img>
                    );
                  }
                  return null;
                })}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
    <ImageCarousel images={xyclops_images} />
    </>
  );
}