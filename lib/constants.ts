export const siteConfig = {
  name: "Oasis Twist Dine",
  description:
    "A cinematic fine dining destination in Tacloban City shaped by artistry, calm luxury, and unforgettable hospitality.",
  url: "https://oasistwistdine.com",
  ogImage:
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
  phone: "+63 917 845 2201",
  email: "reservations@oasistwistdine.com",
  address: "Magsaysay Boulevard, Tacloban City, Leyte 6500",
  hours: [
    "Lunch | Friday to Sunday | 11:30 AM - 2:30 PM",
    "Dinner | Tuesday to Sunday | 5:30 PM - 11:00 PM",
    "Private Dining | By arrangement"
  ],
  socials: {
    instagram: "https://instagram.com/oasistwistdine",
    facebook: "https://facebook.com/oasistwistdine"
  }
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/chef", label: "Chef" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/contact", label: "Contact" }
];

export const storytellingHighlights = [
  {
    eyebrow: "Arrival Experience",
    title: "A warm hush, candlelit textures, and a room composed for lingering evenings.",
    description:
      "From the first pour of sparkling water to the final nightcap, every touchpoint is designed to slow the pulse and sharpen the senses.",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80"
  },
  {
    eyebrow: "Chef Philosophy",
    title: "Technique rooted in restraint, flavor driven by clarity, and plating shaped like modern art.",
    description:
      "Oasis Twist Dine composes each menu around seasonality, balance, and a contemporary interpretation of island hospitality.",
    image:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1400&q=80"
  },
  {
    eyebrow: "Signature Dining",
    title: "Tasting menus, curated wine flights, and tableside finishing for a sense of ceremony.",
    description:
      "The dining room moves like a performance, with discreet choreography from the service team and moments of discovery in every course.",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80"
  }
];
