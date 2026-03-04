import Link from "next/link";
import { MapPinned, Phone } from "lucide-react";

import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function MapBlock() {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
            Visit Us
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground">
            Oasis Twist Dine
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
            <p>{siteConfig.address}</p>
            <p>{siteConfig.phone}</p>
            <p>{siteConfig.email}</p>
            {siteConfig.hours.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="outline">
              <Link href="tel:+639178452201">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </Link>
            </Button>
            <Button asChild>
              <Link href="https://maps.google.com/?q=Tacloban+City" target="_blank">
                <MapPinned className="mr-2 h-4 w-4" />
                Get Directions
              </Link>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-white/10">
          <iframe
            title="Oasis Twist Dine map"
            src="https://www.google.com/maps?q=Tacloban%20City&output=embed"
            className="h-[420px] w-full grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
