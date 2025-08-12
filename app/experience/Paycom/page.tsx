'use client'
import * as React from "react"

import { paycomContent, paycom_images } from '@/content/experienceC/paycomContent'

import DetailsAccordion from "@/components/DetailsAccordion";
import ImageCarousel from "@/components/ImageCarousel";

export default function paycomPage() {
  return (
    <>
    <DetailsAccordion items={paycomContent}/>
    <ImageCarousel images={paycom_images}/>
    </>
  );
}