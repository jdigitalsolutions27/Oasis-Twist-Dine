export type SignatureDish = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export const signatureDishes: SignatureDish[] = [
  {
    name: "Miso Butter Lobster",
    description:
      "Butter-poached lobster tail over saffron rice with yuzu miso glaze and baby leeks.",
    price: "₱2,980",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
  },
  {
    name: "Black Angus Tenderloin",
    description:
      "Grass-fed beef tenderloin with pomme puree, bone marrow jus, and smoked shallot confit.",
    price: "₱2,450",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80"
  },
  {
    name: "Calamansi Pavlova",
    description:
      "Crisp meringue, calamansi curd, torched meringue ribbons, and candied citrus.",
    price: "₱580",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=80"
  }
];
