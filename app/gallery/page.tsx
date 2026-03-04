import { GalleryGrid } from "@/components/gallery-grid";
import { InstagramFeed } from "@/components/instagram-feed";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

export const metadata = createMetadata({
  title: "Gallery | Oasis Twist Dine",
  description:
    "View the gallery of Oasis Twist Dine Restaurant in Tacloban City, featuring luxurious interiors, signature dishes, and dining moments.",
  path: "/gallery"
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A cinematic look at the room, the plates, and the mood."
        description="Browse the visual atmosphere of Oasis Twist Dine, from polished dining rituals to richly textured interiors."
      />
      <GalleryGrid />
      <InstagramFeed />
    </>
  );
}
