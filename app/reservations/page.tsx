import { ReservationForm } from "@/components/reservation-form";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

export const metadata = createMetadata({
  title: "Reservations | Oasis Twist Dine",
  description:
    "Reserve your table at Oasis Twist Dine Restaurant in Tacloban City for elegant dinners, tasting menus, and refined celebrations.",
  path: "/reservations"
});

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Book your table for an unforgettable evening."
        description="Reserve ahead for signature dining, anniversary dinners, and chef-led tasting experiences."
      />
      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
              Reservation Notes
            </p>
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
              <p>We recommend booking at least 48 hours in advance for prime dinner seating.</p>
              <p>Chef&apos;s tasting menus are available nightly in limited quantities.</p>
              <p>For private parties above 8 guests, please use our private dining inquiry form.</p>
            </div>
          </div>
          <ReservationForm />
        </div>
      </section>
    </>
  );
}
