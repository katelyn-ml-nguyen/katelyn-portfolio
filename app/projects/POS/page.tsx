'use client'
import * as React from "react"

import { POS_images, POSContent } from "@/content/projectsC/POSContent";

import ImageCarousel from "@/components/ImageCarousel";
import DetailsAccordion from "@/components/DetailsAccordion";


export default function battleshipPage() {
  return (
    <>
    <DetailsAccordion items={POSContent}/>        
    <ImageCarousel images={POS_images} />
    </>
  );
}