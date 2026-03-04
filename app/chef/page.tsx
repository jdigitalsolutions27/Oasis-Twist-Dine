import { ChefSpotlight } from "@/components/chef-spotlight";
import { createMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";

export const metadata = createMetadata({
  title: "Chef | Oasis Twist Dine",
  description:
    "Meet the chef behind Oasis Twist Dine Restaurant in Tacloban City and explore the philosophy guiding its modern luxury dining experience.",
  path: "/chef"
});

export default function ChefPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Chef"
        title="A culinary point of view shaped by precision, restraint, and grace."
        description="Meet the creative force guiding the tasting menus, signature dishes, and evolving fine dining identity of Oasis Twist Dine."
      />
      <ChefSpotlight />
    </>
  );
}
