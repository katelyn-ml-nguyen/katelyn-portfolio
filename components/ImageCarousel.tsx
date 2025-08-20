import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"; // Adjust import paths as needed
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

type ImageData = {
  url: string;
  description: string;
};

interface ImageCarouselProps {
  images: ImageData[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  return (
    <Carousel
      className="size-fit max-w-5/8 md:max-w-100 mx-auto mb-10"
      plugins={[Autoplay({ playOnInit: true, delay: 5000 })]}
      opts={{ loop: true }}
    >
      <CarouselContent>
        {images.map((image) => (
          <CarouselItem key={image.description}>
            <div>
              <Card>
                <CardContent className="flex aspect-square items-center justify-center">
                  <img className="rounded-md" src={image.url} alt={image.description} />
                </CardContent>
                <CardFooter className="w-full flex justify-center text-center">{image.description}
                </CardFooter>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      { images.length > 1 && (
        <>
        <CarouselPrevious />
        <CarouselNext />
        </>
      )}
    </Carousel>
  );
};

export default ImageCarousel;
