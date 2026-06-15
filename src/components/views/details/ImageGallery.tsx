"use client";

import React, { useState } from "react";
import Image from "next/image";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import type { Vehicle } from "@/types/vehicle.types";

interface ImageGalleryProps {
  car: Vehicle;
}

export function ImageGallery({ car }: ImageGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const getCurrentImage = () => {
    if (car.galleryUrls && car.galleryUrls.length > 0) {
      return car.galleryUrls[activeImageIndex];
    }
    return car.imageUrl;
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? car.galleryUrls.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) =>
      prev === car.galleryUrls.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] group">
        <Image
          src={getCurrentImage()}
          alt={`${car.make} ${car.model}`}
          fill
          className="object-cover transition-transform duration-500"
        />
        {car.galleryUrls.length > 1 && (
          <>
            <button
              aria-label="Previous image"
              onClick={handlePrevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white hover:text-zinc-300 transition-all opacity-0 group-hover:opacity-100 duration-150 hover:scale-105"
            >
              <IoChevronBackOutline className="w-8 h-8" />
            </button>
            <button
              aria-label="Next image"
              onClick={handleNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white hover:text-zinc-300 transition-all opacity-0 group-hover:opacity-100 duration-150 hover:scale-105"
            >
              <IoChevronForwardOutline className="w-8 h-8" />
            </button>
          </>
        )}
        <div className="absolute top-4 left-4 bg-white/90 text-black text-xs uppercase font-medium py-1 px-3 tracking-widest font-sans">
          Certified Unit
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {car.galleryUrls.map((_, i) => (
            <button
              aria-label={`View image ${i + 1}`}
              key={i}
              onClick={() => setActiveImageIndex(i)}
              className={`w-2 h-2 transition-all ${
                i === activeImageIndex ? "bg-white scale-125" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {car.galleryUrls.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {car.galleryUrls.map((img, i) => (
            <button
              aria-label={`View thumbnail ${i + 1}`}
              key={i}
              onClick={() => setActiveImageIndex(i)}
              className={`aspect-[4/3] relative overflow-hidden transition-all ${
                i === activeImageIndex
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt="thumbnail"
                fill
                className="object-cover"
                sizes="25vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
