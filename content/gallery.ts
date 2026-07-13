import { site } from "./site";

export type GalleryItem = {
  type: "outlet" | "reel" | "short" | "photo";
  title: string;
  size?: "tall" | "wide";
  /** ART key (placeholder line-art) until real thumbnails arrive. TODO: replace with real media */
  art: "chai" | "dabara" | "gopura" | "teapot" | "kiosk" | "family";
  thumbnail?: string;
  embedUrl?: string; // TODO: real YouTube/Instagram embed URLs from https://www.instagram.com/karunaada_cafe_/
  location?: string;
};

export const galleryItems: GalleryItem[] = [
  { type: "outlet", title: "Jayanagar Outlet", art: "kiosk", size: "wide", location: "Bengaluru" },
  { type: "reel", title: "Morning Chai Rush", art: "chai", size: "tall", embedUrl: site.instagram },
  { type: "photo", title: "The Dabara Pour", art: "dabara" },
  { type: "short", title: "How We Brew", art: "teapot", embedUrl: site.instagram },
  { type: "photo", title: "Gopura at Golden Hour", art: "gopura", size: "tall" },
  { type: "outlet", title: "Mysuru Outlet", art: "kiosk", location: "Mysuru" },
  { type: "reel", title: "Festival Special", art: "family", embedUrl: site.instagram },
  { type: "photo", title: "Family Evenings", art: "family", size: "wide" },
  { type: "outlet", title: "Hubballi Outlet", art: "kiosk", location: "Hubballi" },
  { type: "short", title: "Filter Coffee Art", art: "dabara", embedUrl: site.instagram },
  { type: "photo", title: "Chai Glass Study", art: "chai" },
  { type: "reel", title: "Grand Opening", art: "gopura", size: "tall", embedUrl: site.instagram },
];
