'use client'
import * as React from "react"

import { msContent, ms_images } from "@/content/experienceC/msContent";

import DetailsAccordion from "@/components/DetailsAccordion";
import ImageCarousel from "@/components/ImageCarousel";

export default function msPage() {
  return (
    <>
    <DetailsAccordion items={msContent}/>
    <ImageCarousel images={ms_images}/>
    </>
  );
}