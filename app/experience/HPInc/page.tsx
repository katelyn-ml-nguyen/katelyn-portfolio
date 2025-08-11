'use client'
import * as React from "react"

import { hpContent, hp_images } from "@/content/experienceC/hpContent";

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";


export default function hpAccordion() {
  return (
    <>
    <Accordion className="mx-auto max-w-2xl p-5" type="multiple">
      {hpContent.map((item) => (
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
              return null;
            })}
          </AccordionContent>
        </AccordionItem>
      ))}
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