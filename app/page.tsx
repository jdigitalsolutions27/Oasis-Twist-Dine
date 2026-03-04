import Link from "next/link";

import { ChefSpotlight } from "@/components/chef-spotlight";
import { HeroCinematic } from "@/components/hero-cinematic";
import { IngredientsSection } from "@/components/ingredients-section";
import { InstagramFeed } from "@/components/instagram-feed";
import { LuxuryDivider } from "@/components/luxury-divider";
import { PrivateDiningSection } from "@/components/private-dining-section";
import { SignatureDishes } from "@/components/signature-dishes";
import { StorytellingSection } from "@/components/storytelling-section";
import { Testimonials } from "@/components/testimonials";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <LuxuryDivider />
      <StorytellingSection />
      <SignatureDishes />
      <ChefSpotlight />
      <IngredientsSection />
      <PrivateDiningSection />
      <Testimonials />
      <InstagramFeed />
      <section className="px-6 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(13,29,28,0.38),rgba(27,18,12,0.78))] p-8 lg:grid-cols-[1fr_auto] lg:items-end lg:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
              Reservations
            </p>
            <h2 className="mt-4 font-serif text-5xl leading-tight text-foreground">
              Reserve an evening shaped with elegance, warmth, and precision.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              Secure a table for tasting menus, special celebrations, and intimate
              nights in the heart of Tacloban City.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/reservations">Reserve Your Table</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
