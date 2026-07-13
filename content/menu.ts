// TODO: verify every item + price against karunaada-cafe-prototype-v4.html
// (prototype file was not present at build time — seeded from spec's section list)

export type MenuItem = { name: string; nameKannada?: string; price: number };
export type MenuSection = { title: string; titleKannada: string; note?: string; items: MenuItem[] };

export const menuSections: MenuSection[] = [
  {
    title: "Milk Based Tea",
    titleKannada: "ಹಾಲಿನ ಚಹಾ",
    items: [
      { name: "Karunaada Special Tea", nameKannada: "ಕರುನಾಡ ಸ್ಪೆಷಲ್ ಟೀ", price: 10 },
      { name: "Ginger Tea", nameKannada: "ಶುಂಠಿ ಟೀ", price: 12 },
      { name: "Elaichi Tea", nameKannada: "ಏಲಕ್ಕಿ ಟೀ", price: 12 },
      { name: "Masala Tea", nameKannada: "ಮಸಾಲ ಟೀ", price: 15 },
      { name: "Chocolate Tea", nameKannada: "ಚಾಕೊಲೇಟ್ ಟೀ", price: 15 },
      { name: "Kesar Badam Tea", nameKannada: "ಕೇಸರ್ ಬಾದಾಮ್ ಟೀ", price: 20 },
    ],
  },
  {
    title: "Jaggery Tea",
    titleKannada: "ಬೆಲ್ಲದ ಚಹಾ",
    note: "Sweetened with pure jaggery — no refined sugar",
    items: [
      { name: "Jaggery Tea", nameKannada: "ಬೆಲ್ಲದ ಟೀ", price: 15 },
      { name: "Jaggery Ginger Tea", nameKannada: "ಬೆಲ್ಲದ ಶುಂಠಿ ಟೀ", price: 18 },
      { name: "Jaggery Masala Tea", nameKannada: "ಬೆಲ್ಲದ ಮಸಾಲ ಟೀ", price: 20 },
    ],
  },
  {
    title: "Water Based Tea",
    titleKannada: "ಕಷಾಯ / ಕಪ್ಪು ಚಹಾ",
    items: [
      { name: "Black Tea", nameKannada: "ಕಪ್ಪು ಟೀ", price: 10 },
      { name: "Lemon Tea", nameKannada: "ನಿಂಬೆ ಟೀ", price: 12 },
      { name: "Ginger Lemon Tea", nameKannada: "ಶುಂಠಿ ನಿಂಬೆ ಟೀ", price: 15 },
      { name: "Kashaya", nameKannada: "ಕಷಾಯ", price: 15 },
    ],
  },
  {
    title: "Green Tea",
    titleKannada: "ಹಸಿರು ಚಹಾ",
    items: [
      { name: "Green Tea", nameKannada: "ಗ್ರೀನ್ ಟೀ", price: 15 },
      { name: "Honey Lemon Green Tea", nameKannada: "ಜೇನು ನಿಂಬೆ ಗ್ರೀನ್ ಟೀ", price: 20 },
    ],
  },
  {
    title: "Milk",
    titleKannada: "ಹಾಲು",
    items: [
      { name: "Hot Milk", nameKannada: "ಬಿಸಿ ಹಾಲು", price: 15 },
      { name: "Badam Milk", nameKannada: "ಬಾದಾಮ್ ಹಾಲು", price: 25 },
      { name: "Turmeric Milk", nameKannada: "ಅರಿಶಿನ ಹಾಲು", price: 20 },
    ],
  },
  {
    title: "Milk Based Coffee",
    titleKannada: "ಹಾಲಿನ ಕಾಫಿ",
    items: [
      { name: "Filter Coffee", nameKannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ", price: 15 },
      { name: "Karunaada Special Coffee", nameKannada: "ಕರುನಾಡ ಸ್ಪೆಷಲ್ ಕಾಫಿ", price: 20 },
      { name: "Jaggery Coffee", nameKannada: "ಬೆಲ್ಲದ ಕಾಫಿ", price: 20 },
      { name: "Black Coffee", nameKannada: "ಕಪ್ಪು ಕಾಫಿ", price: 12 },
    ],
  },
];
