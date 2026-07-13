export type Plan = {
  name: string;
  nameKannada: string;
  kind: string;
  price: string;
  area: string;
  features: string[];
  featured?: boolean;
};

// TODO: real plan pricing, areas and inclusions from the client
export const plans: Plan[] = [
  {
    name: "Karunaada Express",
    nameKannada: "ಕರುನಾಡ ಎಕ್ಸ್‌ಪ್ರೆಸ್",
    kind: "Kiosk",
    price: "₹X.X Lakh", // TODO
    area: "80–150 sq ft",
    features: [
      "Compact kiosk format",
      "Full tea & coffee menu",
      "Branding, signage & setup",
      "Staff training included",
      "Raw material supply chain",
    ],
  },
  {
    name: "Karunaada Cafe",
    nameKannada: "ಕರುನಾಡ ಕೆಫೆ",
    kind: "Cafe",
    price: "₹X.X Lakh", // TODO
    area: "200–400 sq ft",
    featured: true,
    features: [
      "Seated cafe format",
      "Full menu + snacks counter",
      "Complete interior & cultural decor",
      "Staff hiring & training",
      "Marketing launch support",
      "Territory protection",
    ],
  },
  {
    name: "Karunaada Grand",
    nameKannada: "ಕರುನಾಡ ಗ್ರ್ಯಾಂಡ್",
    kind: "Premium",
    price: "₹X.X Lakh", // TODO
    area: "500+ sq ft",
    features: [
      "Flagship premium experience",
      "Extended menu & live counter",
      "Heritage-themed interiors",
      "Dedicated launch campaign",
      "Priority supply & support",
      "Exclusive territory rights",
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is the total investment for a Karunaada Cafe franchise?",
    a: "Investment depends on the format — Karunaada Express kiosks start lowest, while Karunaada Grand premium outlets need larger spaces. Exact figures are shared during your enquiry call. TODO: final pricing.",
  },
  {
    q: "How much space do I need?",
    a: "An Express kiosk works in 80–150 sq ft, a standard Karunaada Cafe in 200–400 sq ft, and a Grand outlet needs 500+ sq ft with seating.",
  },
  {
    q: "What support does the franchise include?",
    a: "Complete setup — branding, interiors, equipment, staff training, raw material supply chain, and marketing support for launch.",
  },
  {
    q: "What is the expected return on investment?",
    a: "Most outlets recover their investment within 12–18 months, driven by high-volume ₹10 tea sales and low operating costs. Actual returns vary by location.",
  },
  {
    q: "Do I need food & beverage experience?",
    a: "No. Our training program covers operations, brewing standards, and customer service. Franchise partners from all backgrounds run successful outlets.",
  },
  {
    q: "Which cities can I open a franchise in?",
    a: "We are expanding across Karnataka and neighbouring states. Territory availability is confirmed during the enquiry process — 90+ outlets and growing.",
  },
];
