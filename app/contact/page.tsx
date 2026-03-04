import { MapBlock } from "@/components/map-block";
import { PageHeader } from "@/components/page-header";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact | Oasis Twist Dine",
  description:
    "Contact Oasis Twist Dine Restaurant in Tacloban City for reservations, directions, and dining inquiries.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Plan your visit with ease."
        description="Find our address, opening hours, direct contact details, and map access for your next dining experience."
      />
      <MapBlock />
    </>
  );
}
