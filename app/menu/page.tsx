import Image from "next/image";

import { menuItems, menuShowcases } from "@/data/menu";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

const categories = [
  "Starters",
  "Signature Plates",
  "Chef Specials",
  "Desserts",
  "Wine & Drinks"
] as const;

export const metadata = createMetadata({
  title: "Menu | Oasis Twist Dine",
  description:
    "Explore the luxury menu at Oasis Twist Dine Restaurant in Tacloban City, featuring refined starters, signature plates, desserts, and curated drinks.",
  path: "/menu"
});

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Menu"
        title="Seasonal luxury dining, course by course."
        description="From delicate crudo to composed mains and indulgent desserts, the menu is designed to feel polished, precise, and deeply satisfying."
      />
      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto space-y-10 max-w-7xl">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-[2rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(13,29,28,0.34),rgba(23,18,13,0.68))] p-6 sm:p-8"
            >
              <h2 className="font-serif text-4xl text-foreground">{category}</h2>
              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {menuShowcases[category].map((sample) => (
                  <div
                    key={sample.title}
                    className="overflow-hidden rounded-[1.75rem] border border-[rgba(243,223,178,0.14)] bg-black/20"
                  >
                    <div className="relative h-56">
                      <Image
                        src={sample.image}
                        alt={sample.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    </div>
                    <div className="p-5">
                      <p className="font-serif text-2xl text-foreground">
                        {sample.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {sample.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <article
                      key={item.name}
                      className="border-t border-white/10 pt-5 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-2xl text-foreground">
                          {item.name}
                        </h3>
                        <p className="text-sm uppercase tracking-[0.2em] text-accent-soft">
                          {item.price}
                        </p>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        {item.description}
                      </p>
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
