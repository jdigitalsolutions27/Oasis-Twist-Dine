import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { LuxurySection } from "@/components/luxury-section";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
];

export function InstagramFeed() {
  return (
    <LuxurySection
      eyebrow="Instagram"
      title="A feed curated like a magazine spread."
      description="Moments from the pass, the dining room, and evenings that unfold under warm light."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {images.map((image, index) => (
          <div
            key={image}
            className="relative min-h-[260px] overflow-hidden rounded-[1.75rem] border border-white/10"
          >
            <Image
              src={image}
              alt={`Oasis Twist Dine Instagram photo ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Button asChild size="lg" variant="outline">
          <Link href="https://instagram.com/oasistwistdine" target="_blank">
            Follow Oasis Twist Dine
          </Link>
        </Button>
      </div>
    </LuxurySection>
  );
}
