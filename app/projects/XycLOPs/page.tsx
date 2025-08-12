'use client'
import * as React from "react"

import { xyclops_images, xyclopsContent } from "@/content/projectsC/xyclopsContent.ts";

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import ImageCarousel from "@/components/ui/ImageCarousel";
import DetailsAccordion from "@/components/ui/DetailsAccordion";


export default function xyclopsDetails() {
  return (
    <>
    <DetailsAccordion items={xyclopsContent}/>        
    <ImageCarousel images={xyclops_images} />
    </>
  );
}