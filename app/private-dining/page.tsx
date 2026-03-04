import { PrivateDiningSection } from "@/components/private-dining-section";
import { ReservationForm } from "@/components/reservation-form";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

export const metadata = createMetadata({
  title: "Private Dining | Oasis Twist Dine",
  description:
    "Plan private dining at Oasis Twist Dine Restaurant in Tacloban City for corporate dinners, anniversaries, birthdays, and luxury group events.",
  path: "/private-dining"
});

export default function PrivateDiningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Private Dining"
        title="Elegant celebrations and hosted dinners, tailored to your occasion."
        description="Reserve a beautifully composed private dining experience for milestone evenings, executive hosting, and luxury group celebrations."
      />
      <PrivateDiningSection />
      <section className="px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
              Tailored Experiences
            </p>
            <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
              <p>Custom menus and tasting progressions for groups from 8 to 40 guests.</p>
              <p>Optional wine pairings, floral styling, welcome cocktails, and live music coordination.</p>
              <p>Discreet event planning support from inquiry to final service execution.</p>
            </div>
          </div>
          <ReservationForm mode="inquiry" />
        </div>
      </section>
    </>
  );
}
