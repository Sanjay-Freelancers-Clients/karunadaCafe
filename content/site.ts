export const site = {
  name: "Karunaada Cafe",
  nameKannada: "ಕರುನಾಡ ಕೆಫೆ",
  tagline: "With Culture & Taste",
  url: "https://karunaadacafe.com", // TODO: final domain
  instagram: "https://www.instagram.com/karunaada_cafe_/",
  phone: "+91 99999 99999", // TODO: real phone number
  email: "hello@karunaadacafe.com", // TODO: real email
  address: "Bengaluru, Karnataka, India", // TODO: real HQ address
};

export function whatsappLink(message = "Hi! I'm interested in a Karunaada Cafe franchise.") {
  const num = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
