export type Review = {
  name: string;
  title: string;
  quote: string;
  rating: number;
};

export const reviews: Review[] = [
  {
    name: "Isabella Tan",
    title: "Luxury Travel Editor",
    quote: "An extraordinary dining experience from start to finish.",
    rating: 5
  },
  {
    name: "Marco Velasco",
    title: "Private Client Host",
    quote:
      "The room feels cinematic, the pacing is flawless, and every plate lands with confidence.",
    rating: 5
  },
  {
    name: "Sofia Lim",
    title: "Celebration Guest",
    quote:
      "We booked an anniversary dinner and left feeling as though the entire evening had been composed for us.",
    rating: 5
  }
];
