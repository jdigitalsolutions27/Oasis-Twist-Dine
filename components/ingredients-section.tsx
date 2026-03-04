import { Leaf, Shell, Sparkles, Wine } from "lucide-react";

import { LuxurySection } from "@/components/luxury-section";

const ingredients = [
  {
    icon: Leaf,
    title: "Seasonal Produce",
    description:
      "Greens, citrus, and aromatic herbs sourced from regional growers and selected around peak freshness."
  },
  {
    icon: Shell,
    title: "Prized Seafood",
    description:
      "Line-caught fish, premium shellfish, and coastal ingredients handled with precision and restraint."
  },
  {
    icon: Sparkles,
    title: "Refined Pantry",
    description:
      "Single-origin chocolates, cultured butters, truffles, and aged vinegars chosen for depth and balance."
  },
  {
    icon: Wine,
    title: "Cellar Pairings",
    description:
      "A sommelier-led list of champagnes, whites, reds, and zero-proof pairings designed to elevate each course."
  }
];

export function IngredientsSection() {
  return (
    <LuxurySection
      eyebrow="Ingredients Story"
      title="Sourcing that begins with rarity, integrity, and flavor at its most vivid."
      description="Our kitchen favors ingredient-led cooking, where every component has a purpose and provenance."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {ingredients.map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6"
          >
            <item.icon className="h-10 w-10 text-accent" />
            <h3 className="mt-6 font-serif text-2xl text-foreground">
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-muted">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </LuxurySection>
  );
}
