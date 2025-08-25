'use client'
import * as React from "react"

import { website_images, websiteContent } from "@/content/projectsC/websiteContent";

import ImageCarousel from "@/components/ImageCarousel";
import DetailsAccordion from "@/components/DetailsAccordion";


export default function WebsitePage() {
  return (
    <>
    <DetailsAccordion items={websiteContent}/>        
    <ImageCarousel images={website_images} />
    </>
  );
}