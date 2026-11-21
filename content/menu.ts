// Source: "Eng Menu.pdf" from the Karunaada Cafe team (Nov 2026), the branch menu board.
// `price` is the Normal size; `large` is the Large size when the menu lists one.
// Sections and items appear on the site in this order.

export type MenuItem = { name: string; price: number; large?: number; note?: string };
export type MenuSection = { title: string; items: MenuItem[] };

export const menuSections: MenuSection[] = [
  {
    title: "Milk Based Tea",
    items: [
      { name: "Karunaada Special Tea", price: 12, large: 15 },
      { name: "Kadak Tea", price: 15, large: 20 },
      { name: "Rose Tea", price: 15, large: 20 },
      { name: "Chocolate Tea", price: 20, large: 25 },
      { name: "Pan Tea", price: 15, large: 20 },
      { name: "Masala Tea", price: 15, large: 20 },
      { name: "Boost Tea", price: 15, large: 20 },
    ],
  },
  {
    title: "Jaggery Tea",
    items: [
      { name: "Plain Jaggery Tea", price: 15, large: 20 },
      { name: "Ginger Jaggery Tea", price: 15, large: 20 },
      { name: "Masala Jaggery Tea", price: 15, large: 20 },
      { name: "Elachi Jaggery Tea", price: 15, large: 20 },
    ],
  },
  {
    title: "Water Based Tea",
    items: [
      { name: "Lemon Tea", price: 12, large: 15 },
      { name: "Lemon Tea with Honey", price: 15 },
      { name: "Lemon Tea with Pepper", price: 15 },
      { name: "Lemon Masala Tea", price: 15 },
      { name: "Lemon Ginger Tea", price: 15 },
      { name: "Special Lemon Tea", price: 20, note: "With chia seeds, honey and natural lemon" },
    ],
  },
  {
    title: "Green Tea",
    items: [
      { name: "Green Tea", price: 12 },
      { name: "Green Tea with Pepper", price: 15 },
      { name: "Green Tea with Honey", price: 15 },
      { name: "Green Tea with Masala", price: 15 },
    ],
  },
  {
    title: "Milk",
    items: [
      { name: "Badam Milk", price: 15, large: 20 },
      { name: "Jaggery Milk", price: 15, large: 20 },
      { name: "Hot Chocolate Milk", price: 15 },
      { name: "Boost", price: 15, large: 20 },
      { name: "Horlicks", price: 15, large: 20 },
      { name: "Turmeric Milk", price: 10, large: 15 },
      { name: "Rose Milk", price: 20 },
    ],
  },
  {
    title: "Milk Based Coffee",
    items: [
      { name: "Filter Coffee", price: 15, large: 20 },
      { name: "Karunaada Special Coffee", price: 20 },
      { name: "Jaggery Coffee", price: 15, large: 20 },
      { name: "Hot Chocolate Coffee", price: 20 },
      { name: "Shunti Coffee", price: 15, large: 20 },
      { name: "Malnad Kashaya", price: 15, large: 20 },
    ],
  },
  {
    title: "Water Based Coffee",
    items: [
      { name: "Black Coffee", price: 10, large: 15 },
      { name: "Black Coffee with Jaggery", price: 15, large: 20 },
      { name: "Black Coffee with Honey", price: 15, large: 20 },
    ],
  },
  {
    title: "Cold",
    items: [
      { name: "Cold Badam Milk", price: 35 },
      { name: "Cold Coffee", price: 49 },
      { name: "Cold Boost", price: 35 },
      { name: "Cold Horlicks", price: 35 },
      { name: "Butter Milk", price: 10 },
      { name: "Lemon Juice", price: 25 },
      { name: "Masala Soda", price: 25 },
    ],
  },
  {
    title: "Mocktails",
    items: [
      { name: "Blue Dragon", price: 49 },
      { name: "Virgin Mojito", price: 49 },
      { name: "Ice Lemon Tea", price: 49 },
      { name: "Kukum Mojito", price: 49 },
      { name: "Lime Mint Mojito", price: 49 },
      { name: "Virgin Vanilla", price: 49 },
    ],
  },
  {
    title: "Snacks",
    items: [
      { name: "Onion Samosa", price: 15 },
      { name: "Maddur Vada", price: 20 },
      { name: "French Fries", price: 55, large: 80 },
    ],
  },
];

/** Total items on the menu, used for the number on the home page. */
export const menuItemCount = menuSections.reduce((n, s) => n + s.items.length, 0);
