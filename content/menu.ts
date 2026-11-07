// TODO: verify every item + price against karunaada-cafe-prototype-v4.html
// (prototype file was not present at build time — seeded from spec's section list)

export type MenuItem = { name: string; price: number };
export type MenuSection = { title: string; note?: string; items: MenuItem[] };

export const menuSections: MenuSection[] = [
  {
    title: "Milk Based Tea",
    items: [
      { name: "Karunaada Special Tea", price: 10 },
      { name: "Ginger Tea", price: 12 },
      { name: "Elaichi Tea", price: 12 },
      { name: "Masala Tea", price: 15 },
      { name: "Chocolate Tea", price: 15 },
      { name: "Kesar Badam Tea", price: 20 },
    ],
  },
  {
    title: "Jaggery Tea",
    note: "Sweetened with pure jaggery, no refined sugar",
    items: [
      { name: "Jaggery Tea", price: 15 },
      { name: "Jaggery Ginger Tea", price: 18 },
      { name: "Jaggery Masala Tea", price: 20 },
    ],
  },
  {
    title: "Water Based Tea",
    items: [
      { name: "Black Tea", price: 10 },
      { name: "Lemon Tea", price: 12 },
      { name: "Ginger Lemon Tea", price: 15 },
      { name: "Kashaya", price: 15 },
    ],
  },
  {
    title: "Green Tea",
    items: [
      { name: "Green Tea", price: 15 },
      { name: "Honey Lemon Green Tea", price: 20 },
    ],
  },
  {
    title: "Milk",
    items: [
      { name: "Hot Milk", price: 15 },
      { name: "Badam Milk", price: 25 },
      { name: "Turmeric Milk", price: 20 },
    ],
  },
  {
    title: "Milk Based Coffee",
    items: [
      { name: "Filter Coffee", price: 15 },
      { name: "Karunaada Special Coffee", price: 20 },
      { name: "Jaggery Coffee", price: 20 },
      { name: "Black Coffee", price: 12 },
    ],
  },
];
