export type Plan = {
  name: string;
  kind: string;
  price: string;
  priceFull: string;
  area: string;
  highlights: string[];
  groups: { title: string; items: string[] }[];
  note?: string;
  featured?: boolean;
};

// Source: Classic, Classic Plus & Platinum plan brochures shared by the Karunaada Cafe team (Nov 2026).
export const plans: Plan[] = [
  {
    name: "Classic Plan",
    kind: "Starter setup",
    price: "₹1.49 Lakh",
    priceFull: "₹1,49,000",
    area: "Shop setup plan provided",
    highlights: [
      "Karunaada special tea powder kit, 9 varieties (₹40K business return)",
      "3D name board (3×8)",
      "Brass tea kettle (6 L) & mini burner",
      "1 box tea glass cups (100 pcs)",
      "2 branded T-shirts & 5 days training for 2 members",
      "Shop setup plan",
      "5-year agreement",
    ],
    groups: [
      {
        title: "Stock & training",
        items: [
          "Karunaada special tea powder kit, 9 varieties (worth ₹40K business return)",
          "2 branded T-shirts",
          "5 days training for 2 members",
        ],
      },
      { title: "Branding", items: ["3D name board (3×8)"] },
      {
        title: "Equipment & supplies",
        items: ["Brass tea kettle (6 L) & mini burner", "1 box tea glass cups (100 pcs)"],
      },
      { title: "Setup & agreement", items: ["Shop setup plan", "5-year agreement"] },
    ],
    note: "Transport extra.",
  },
  {
    name: "Classic Plus Plan",
    kind: "Modern setup",
    price: "₹3.6 Lakh",
    priceFull: "₹3,60,000",
    area: "10×10 ft (100 sq ft)",
    highlights: [
      "9 varieties of tea powder, raw materials & mocktails (₹60K business returns)",
      "3×10 3D premium name board, ACP menu board & 3D logo",
      "UPVC 10×10 grand interior for 4 sides",
      "Grand 6 ft stainless steel tea counter with cookies displayer",
      "Kitchen, crockery & brass tea-making equipment",
      "4 T-shirts & 5 days training for 2 members",
      "Government certified certificate & 5-year franchise agreement",
    ],
    groups: [
      {
        title: "Stock & training",
        items: [
          "9 varieties of tea powder, raw materials & mocktails (₹60K business returns)",
          "4 branded T-shirts",
          "5 days training for 2 members",
        ],
      },
      {
        title: "Branding & signage",
        items: [
          "3×10 3D premium name board, 5-year warranty, 1-year lighting warranty",
          "ACP menu board",
          "3D logo",
          "Pole board for road, two sides",
        ],
      },
      {
        title: "Kitchen & preparation",
        items: [
          "Tea preparation 30-inch stove & brass vessel",
          "Brass tea kettle & mini burner with heat machine",
          "All types of pans & electric induction stove",
          "Crockery items & all types of tea glasses",
        ],
      },
      {
        title: "Interior & counters",
        items: [
          "UPVC 10×10 grand interior for 4 sides",
          "Grand 6 ft stainless steel tea counter with 1 ft cookies displayer",
          "Pickup table (4 ft)",
          "Tea glass storage counter",
          "Round standing table & used-cups holder",
          "10 sitting stools",
        ],
      },
      {
        title: "Legal & franchise",
        items: ["Government certified certificate", "5-year franchise agreement"],
      },
    ],
    note: "Transportation and electrical work extra.",
  },
  {
    name: "Platinum Plan",
    kind: "Premium setup",
    price: "₹5.4 Lakh",
    priceFull: "₹5,40,000",
    area: "Up to 100 sq ft",
    featured: true,
    highlights: [
      "Karunaada special tea powder kit, 9 varieties (₹60K business return)",
      "5 kg coffee powder & coffee filter machine",
      "3D name board, roadside pole board, scrolling LED board & LED grand menu",
      "UPVC 4-side interior (7-year warranty) & wooden counter (25-year warranty)",
      "Branded double-door fridge, mixer grinder & 2 CCTV cameras",
      "Electrical work & one-time transport included",
      "Government certified certificate & 5-year agreement",
    ],
    groups: [
      {
        title: "Tea, coffee & training",
        items: [
          "Karunaada special tea powder kit, 9 varieties (worth ₹60K business return)",
          "5 kg coffee powder",
          "Coffee filter machine",
          "4 branded T-shirts",
          "5 days training for 2 members",
        ],
      },
      {
        title: "Branding & signage",
        items: [
          "3D name board (3×10)",
          "Pole two-sided roadside name board",
          "Scrolling LED board",
          "3D logo installation",
          "LED grand menu",
        ],
      },
      {
        title: "Equipment & appliances",
        items: [
          "Branded double-door fridge",
          "Sujatha mixer grinder",
          "Electric stove (with warranty)",
          "Two branded CCTV cameras",
          "Tea kettle & one mini burner",
          "3 ft stainless steel burner",
          "Tea preparation brass vessel",
          "Kitchen & crockery items",
        ],
      },
      {
        title: "Shop setup & counters",
        items: [
          "Shop setup up to 100 sq ft",
          "UPVC 4-side interior, 7-year warranty",
          "6–7 ft grand wooden counter with rafter, storage & cash box, 25-year warranty",
          "Stainless steel biscuit display counter with hot case (30 in)",
          "Stainless steel pickup counter with two shelves (5 ft)",
          "Stainless steel 3-step tray counter for glass storage",
          "4 ft standing table & used-cups stainless steel table",
          "10 sitting stools",
        ],
      },
      {
        title: "Supplies & services",
        items: [
          "1 box tea glass cups (100 pcs) & all types of glasses",
          "Electrical work",
          "One-time transport included",
          "Government certified certificate",
          "5-year agreement",
        ],
      },
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is the total investment for a Karunaada Cafe franchise?",
    a: "There are three plans: the Classic Plan at ₹1,49,000 (starter kit with tea powder, name board, brass kettle and training; transport extra), the Classic Plus Plan at ₹3,60,000 (modern setup, transportation and electrical work extra) and the Platinum Plan at ₹5,40,000 (premium setup with electrical work and one-time transport included).",
  },
  {
    q: "How much space do I need?",
    a: "The Classic Plan comes with a shop setup plan for your own space. Classic Plus and Platinum are designed for a compact outlet of about 100 sq ft, the Classic Plus interior is a 10×10 ft UPVC fit-out, and the Platinum shop setup covers up to 100 sq ft.",
  },
  {
    q: "What is included in the franchise?",
    a: "Every plan includes 9 varieties of Karunaada tea powder, a 3D name board, a brass tea kettle and burner, branded T-shirts, 5 days of training for 2 members and a 5-year agreement. Classic Plus and Platinum add full interiors, counters, kitchen equipment, seating, extra signage and a government certified certificate.",
  },
  {
    q: "What does the Platinum Plan add over Classic Plus?",
    a: "Platinum adds 5 kg coffee powder and a coffee filter machine, a scrolling LED board and LED grand menu, a branded double-door fridge, mixer grinder, two CCTV cameras, a wooden counter with 25-year warranty, a 7-year warranty on the UPVC interior, and includes electrical work and one-time transport.",
  },
  {
    q: "Do I need food & beverage experience?",
    a: "No. All plans include 5 days of hands-on training for 2 members covering brewing standards, operations and customer service.",
  },
  {
    q: "Which cities can I open a franchise in?",
    a: "We are expanding beyond Karnataka into other states. Tell us your preferred city in the enquiry form, and territory availability is confirmed on the call with our franchise team.",
  },
];
