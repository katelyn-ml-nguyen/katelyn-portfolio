'use client'
import * as React from "react"

import { hpContent, hp_images } from "@/content/experienceC/hpContent";

import { Card, CardAction, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import ImageCarousel from "@/components/ui/ImageCarousel";
import DetailsAccordion from "@/components/ui/DetailsAccordion";


export default function hpAccordion() {
  return (
    <>
    <DetailsAccordion items={hpContent}/>
    <ImageCarousel images={hp_images}/>
    </>
  );
}