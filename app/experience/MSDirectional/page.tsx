'use client'
import * as React from "react"

import { msContent, ms_images } from "@/content/experienceC/msContent";

import DetailsAccordion from "@/components/ui/DetailsAccordion";
import ImageCarousel from "@/components/ui/ImageCarousel";

export default function Home() {
  return (
    <>
    <DetailsAccordion items={msContent}/>
    <ImageCarousel images={ms_images}/>
    </>
  );
}