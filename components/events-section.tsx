import Image from "next/image";

import { events } from "@/data/events";
import { LuxurySection } from "@/components/luxury-section";

export function EventsSection() {
  return (
    <LuxurySection
      eyebrow="Upcoming Events"
      title="Evenings designed as limited-seat experiences."
      description="Join themed dinners, live music nights, and guided tasting events that bring a fresh layer of ceremony to the dining room."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {events.map((event) => (
          <article
            key={event.title}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5"
          >
            <div className="relative h-72">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-4 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-accent-soft">
                {event.date}
              </p>
              <h3 className="font-serif text-3xl text-foreground">
                {event.title}
              </h3>
              <p className="text-sm leading-7 text-muted">{event.description}</p>
            </div>
          </article>
        ))}
      </div>
    </LuxurySection>
  );
}
