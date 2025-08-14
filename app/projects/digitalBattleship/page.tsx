'use client'
import * as React from "react"

import { battleship_images, battleshipContent } from "@/content/projectsC/battleshipContent";

import ImageCarousel from "@/components/ImageCarousel";
import DetailsAccordion from "@/components/DetailsAccordion";


export default function battleshipPage() {
  return (
    <>
    <DetailsAccordion items={battleshipContent}/>        
    <ImageCarousel images={battleship_images} />
    </>
  );
}