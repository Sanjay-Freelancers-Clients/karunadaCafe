// Contact details come from env (NEXT_PUBLIC_* so client components can read them too).
// Fallbacks are placeholders — set the real values in .env.local / Vercel.
const env = (v: string | undefined, fallback: string) => (v && v.trim()) || fallback;

export const site = {
  name: "Karunaada Cafe",
  tagline: "With Culture & Taste",
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "https://karunaadacafe.shop"),
  instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL, "https://www.instagram.com/karunaada_cafe_/"),
  instagramHandle: "@karunaada_cafe_",
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE, "+91 63607 13172"),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "karunaadacafe@gmail.com"),
  address: env(process.env.NEXT_PUBLIC_CONTACT_ADDRESS, "Bengaluru, Karnataka, India"),
  outletCount: "150+",
};

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;

export function whatsappLink(message = "Hi! I'm interested in a Karunaada Cafe franchise.") {
  const num = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "916360713172");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
