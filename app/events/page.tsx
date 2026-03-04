import { EventsSection } from "@/components/events-section";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

export const metadata = createMetadata({
  title: "Events | Oasis Twist Dine",
  description:
    "Discover upcoming events at Oasis Twist Dine Restaurant in Tacloban City, including wine pairings, tasting nights, and live jazz dinners.",
  path: "/events"
});

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Curated nights that elevate the dining room."
        description="Limited-seat experiences featuring pairings, chef-led tastings, and live performances designed for guests who savor exceptional evenings."
      />
      <EventsSection />
    </>
  );
}
