'use client'
import * as React from "react"

import { hpContent, hp_images } from "@/content/experienceC/hpContent";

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