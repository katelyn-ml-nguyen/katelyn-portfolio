'use client'
import * as React from "react"

import { xyclops_images, xyclopsContent } from "@/content/projectsC/xyclopsContent.ts";

import ImageCarousel from "@/components/ImageCarousel";
import DetailsAccordion from "@/components/DetailsAccordion";


export default function xyclopsPage() {
  return (
    <>
    <DetailsAccordion items={xyclopsContent}/>        
    <ImageCarousel images={xyclops_images} />
    </>
  );
}