import { IngredientsSection } from "@/components/ingredients-section";
import { LuxurySection } from "@/components/luxury-section";
import { PageHeader } from "@/components/page-header";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About | Oasis Twist Dine",
  description:
    "Learn about the philosophy, atmosphere, and culinary identity behind Oasis Twist Dine Restaurant in Tacloban City.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Built as a sanctuary for refined dining in Tacloban City."
        description="Oasis Twist Dine pairs modern culinary artistry with resort-like calm, offering guests an elegant setting for intimate dinners and meaningful celebrations."
      />
      <LuxurySection
        title="Every touchpoint is designed to feel measured, polished, and deeply welcoming."
        description="From the glow of the room to the pacing of service, Oasis Twist Dine was imagined as a hospitality experience rather than a simple meal."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            "Calm, candlelit interiors with layered textures and sculptural lighting.",
            "Menus shaped by seasonality, balance, and elevated regional hospitality.",
            "Service choreography that feels discreet, attentive, and personal."
          ].map((item) => (
            <div
              key={item}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-sm leading-7 text-muted"
            >
              {item}
            </div>
          ))}
        </div>
      </LuxurySection>
      <IngredientsSection />
    </>
  );
}
