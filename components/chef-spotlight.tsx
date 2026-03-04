import Image from "next/image";

import { LuxurySection } from "@/components/luxury-section";

export function ChefSpotlight() {
  return (
    <LuxurySection
      eyebrow="Chef Spotlight"
      title="A kitchen led by quiet confidence and modern culinary artistry."
      description="Chef Alejandro Sarenas brings over 15 years of culinary mastery, blending tradition with modern creativity."
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-[rgba(243,223,178,0.14)]">
          <Image
            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1400&q=80"
            alt="Head chef at Oasis Twist Dine"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        </div>
        <div className="rounded-[2rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(12,26,25,0.34),rgba(22,17,12,0.74))] p-8 backdrop-blur-sm sm:p-10">
          <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
            Philosophy
          </p>
          <p className="mt-5 font-serif text-4xl leading-tight text-foreground">
            &ldquo;Luxury begins when every detail feels intentional.&rdquo;
          </p>
          <div className="mt-8 space-y-5 text-base leading-8 text-muted">
            <p>
              His menus are shaped by pristine ingredients, disciplined
              technique, and the belief that restraint allows flavor to speak
              with elegance.
            </p>
            <p>
              After refining his craft across contemporary kitchens in Singapore
              and Manila, Chef Alejandro returned with a vision for a dining room
              that feels serene, transportive, and unmistakably personal.
            </p>
            <p>
              At Oasis Twist Dine, every tasting menu is composed to move from
              brightness to depth with a natural rhythm, like an evening well
              spent.
            </p>
          </div>
        </div>
      </div>
    </LuxurySection>
  );
}
