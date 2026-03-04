export type MenuCategory =
  | "Starters"
  | "Signature Plates"
  | "Chef Specials"
  | "Desserts"
  | "Wine & Drinks";

export type MenuItem = {
  category: MenuCategory;
  name: string;
  description: string;
  price: string;
};

export const menuItems: MenuItem[] = [
  {
    category: "Starters",
    name: "Oscietra Caviar Blini",
    description:
      "Warm buckwheat blini with cultured cream, chive oil, and a delicate spoon of oscietra caviar.",
    price: "₱1,480"
  },
  {
    category: "Starters",
    name: "Coconut-Lime Hamachi",
    description:
      "Yellowtail crudo dressed with young coconut leche de tigre, calamansi pearls, and herb ash.",
    price: "₱960"
  },
  {
    category: "Starters",
    name: "Roasted Beet Mosaic",
    description:
      "Smoked beets, whipped chevre, pistachio praline, and compressed orange with aged balsamic.",
    price: "₱720"
  },
  {
    category: "Starters",
    name: "Lobster Bisque Cappuccino",
    description:
      "Silken lobster bisque finished tableside with tarragon foam and brioche crumble.",
    price: "₱880"
  },
  {
    category: "Starters",
    name: "Truffle Ember Bread",
    description:
      "Charcoal milk bread served with truffle cultured butter and sea salt flakes.",
    price: "₱540"
  },
  {
    category: "Signature Plates",
    name: "Atlantic Salmon au Citron",
    description:
      "Pan-seared Atlantic salmon finished with lemon butter sauce and seasonal herbs.",
    price: "₱1,650"
  },
  {
    category: "Signature Plates",
    name: "Black Angus Tenderloin",
    description:
      "Grass-fed beef tenderloin with pomme puree, bone marrow jus, and smoked shallot confit.",
    price: "₱2,450"
  },
  {
    category: "Signature Plates",
    name: "Miso Butter Lobster",
    description:
      "Butter-poached lobster tail over saffron rice with yuzu miso glaze and baby leeks.",
    price: "₱2,980"
  },
  {
    category: "Signature Plates",
    name: "Duck Breast Royale",
    description:
      "Dry-aged duck breast, cherry gastrique, parsnip silk, and roasted heirloom carrots.",
    price: "₱1,980"
  },
  {
    category: "Signature Plates",
    name: "Forest Mushroom Risotto",
    description:
      "Acquerello rice with brown butter mushrooms, parmesan cloud, and crispy sage.",
    price: "₱1,280"
  },
  {
    category: "Chef Specials",
    name: "Seven-Spice Lamb Saddle",
    description:
      "Herb-crusted lamb saddle with eggplant caviar, black garlic glaze, and fig reduction.",
    price: "₱2,620"
  },
  {
    category: "Chef Specials",
    name: "Scallop & Uni Harmony",
    description:
      "Hokkaido scallops, sea urchin sabayon, fennel pollen, and champagne beurre blanc.",
    price: "₱2,240"
  },
  {
    category: "Chef Specials",
    name: "Coal-Roasted Chicken Supreme",
    description:
      "Free-range chicken with foie gras jus, caramelized onions, and pomme fondant.",
    price: "₱1,760"
  },
  {
    category: "Chef Specials",
    name: "Charred King Prawns",
    description:
      "Jumbo king prawns with fermented chili glaze, charred corn veloute, and basil oil.",
    price: "₱1,920"
  },
  {
    category: "Chef Specials",
    name: "Wagyu Short Rib Bourguignon",
    description:
      "Slow-braised wagyu short rib, pearl onion lacquer, and truffled root vegetable puree.",
    price: "₱2,380"
  },
  {
    category: "Desserts",
    name: "Vanilla Bean Mille-Feuille",
    description:
      "Caramelized puff pastry layered with vanilla diplomat cream and tahitian vanilla glaze.",
    price: "₱620"
  },
  {
    category: "Desserts",
    name: "Dark Chocolate Sphere",
    description:
      "Single-origin chocolate shell with salted caramel mousse and warm espresso sauce.",
    price: "₱680"
  },
  {
    category: "Desserts",
    name: "Calamansi Pavlova",
    description:
      "Crisp meringue, calamansi curd, torched meringue ribbons, and candied citrus.",
    price: "₱580"
  },
  {
    category: "Desserts",
    name: "Pandan Creme Brulee",
    description:
      "Velvety pandan custard with burnt sugar glass and coconut sable.",
    price: "₱540"
  },
  {
    category: "Desserts",
    name: "Cheese Course Selection",
    description:
      "A refined board of imported cheeses, honeycomb, grapes, and toasted fruit bread.",
    price: "₱1,180"
  },
  {
    category: "Wine & Drinks",
    name: "Champagne Prelude",
    description:
      "House-poured champagne with brioche notes, bright citrus, and a fine persistent mousse.",
    price: "₱980"
  },
  {
    category: "Wine & Drinks",
    name: "Sancerre Blanc",
    description:
      "Mineral-driven sauvignon blanc with white blossom aromatics and a precise finish.",
    price: "₱760"
  },
  {
    category: "Wine & Drinks",
    name: "Burgundy Pinot Noir",
    description:
      "Elegant red berry character, soft tannins, and subtle spice for richer courses.",
    price: "₱840"
  },
  {
    category: "Wine & Drinks",
    name: "Golden Sand Mocktail",
    description:
      "Pineapple, ginger cordial, lemongrass distillate, and sparkling citrus tonic.",
    price: "₱420"
  },
  {
    category: "Wine & Drinks",
    name: "Nocturne Old Fashioned",
    description:
      "Small-batch bourbon, cacao bitters, demerara, and orange oils over a crystal cube.",
    price: "₱560"
  }
];
