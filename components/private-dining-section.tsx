import { GlassWater, Landmark, Music4, Users } from "lucide-react";

import { LuxurySection } from "@/components/luxury-section";

const experiences = [
  {
    icon: Users,
    title: "Corporate Dinners",
    description:
      "Impress key clients with composed service, custom menus, and a private setting built for meaningful conversation."
  },
  {
    icon: Landmark,
    title: "Anniversaries",
    description:
      "Celebrate milestone evenings with floral styling, champagne service, and a menu designed around your story."
  },
  {
    icon: Music4,
    title: "Birthday Celebrations",
    description:
      "Gather under warm candlelight for chef-led tasting experiences, curated pairings, and polished hosting."
  },
  {
    icon: GlassWater,
    title: "Luxury Group Dining",
    description:
      "Reserve semi-private and fully private spaces for intimate groups seeking calm, elevated hospitality."
  }
];

export function PrivateDiningSection() {
  return (
    <LuxurySection
      eyebrow="Private Dining"
      title="Celebrations and business occasions staged with discretion and style."
      description="Our events team creates bespoke dining experiences with personalized menus, wine curation, and seamless hosting."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {experiences.map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(12,24,23,0.3),rgba(21,17,13,0.68))] p-6"
          >
            <item.icon className="h-10 w-10 text-accent" />
            <h3 className="mt-5 font-serif text-2xl text-foreground">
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
