export type EventItem = {
  title: string;
  date: string;
  description: string;
  image: string;
};

export const events: EventItem[] = [
  {
    title: "Champagne & Caviar Evening",
    date: "March 28, 2026",
    description:
      "A five-course tasting paired with grower champagne, oscietra caviar, and live cello accompaniment.",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Chef's Fire & Sea Tasting",
    date: "April 11, 2026",
    description:
      "An intimate chef-led dinner focused on charcoal-kissed seafood, coastal herbs, and rare white wines.",
    image:
      "https://images.unsplash.com/photo-1515669097368-22e68427d265?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Live Jazz Supper Club",
    date: "April 25, 2026",
    description:
      "A late-night dining salon with a trio ensemble, reserve cocktails, and a six-dish menu of midnight favorites.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80"
  }
];
