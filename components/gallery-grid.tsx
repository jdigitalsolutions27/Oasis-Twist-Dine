"use client";

import Image from "next/image";
import { useState } from "react";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { LuxurySection } from "@/components/luxury-section";

const galleryImages = [
  {
    title: "Candlelit Dining Room",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Signature Tasting",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Chef's Counter",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Private Celebration",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Wine Service",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Dessert Course",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80"
  }
];

export function GalleryGrid() {
  const [selected, setSelected] = useState(galleryImages[0]);

  return (
    <LuxurySection
      eyebrow="Gallery"
      title="A visual study in atmosphere, plating, and polished hospitality."
      description="Browse dining moments, signature dishes, and the interiors that define the Oasis Twist Dine experience."
    >
      <Dialog>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {galleryImages.map((item, index) => (
            <DialogTrigger asChild key={item.title}>
              <button
                type="button"
                className="group relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/10 text-left"
                onClick={() => setSelected(item)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-xs uppercase tracking-[0.35em] text-accent-soft">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-foreground">
                    {item.title}
                  </h3>
                </div>
              </button>
            </DialogTrigger>
          ))}
        </div>
        <DialogContent className="p-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
            <Image
              src={selected.image}
              alt={selected.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-accent-soft">
                Gallery View
              </p>
              <h3 className="mt-2 font-serif text-4xl text-foreground">
                {selected.title}
              </h3>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </LuxurySection>
  );
}
