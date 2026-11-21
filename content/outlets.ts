export type Outlet = {
  area: string;
  city: string;
  lat: number;
  lng: number;
  /** Exact Google Maps link for this outlet. Paste it here when you have it. */
  mapsUrl?: string;
};

const o = (area: string, city: string, lat: number, lng: number, mapsUrl?: string): Outlet => ({ area, city, lat, lng, mapsUrl });

// Outlet list from the Karunaada Cafe team (Nov 2026), spellings normalised.
// Pins are at the locality's coordinates (OpenStreetMap), not the shop's exact address.
// "Directions" opens a Google Maps search for "Karunaada Cafe <area>, <city>" until a mapsUrl is added.
// Repeated places are separate outlets in the same area, as listed by the team.
export const outlets: Outlet[] = [
  o("Pipeline Road", "Bengaluru", 12.9664, 77.5445),
  o("Nagavalli", "Tumakuru", 13.2178, 77.0561),
  o("Hebbur", "Tumakuru", 13.1539, 77.0334),
  o("Talikoti", "Vijayapura", 16.4745, 76.3117),
  o("Gulur", "Tumakuru", 13.2941, 77.0909),
  o("Belagavi", "Belagavi", 16.1588, 74.8889),
  o("Anekal", "Bengaluru", 12.7103, 77.6886),
  o("Channasandra", "Bengaluru", 12.9873, 77.7539),
  o("Afzalpur", "Kalaburagi", 17.2006, 76.3606),
  o("Rajajinagar", "Bengaluru", 13.0005, 77.5497),
  o("Vidyaranyapura", "Bengaluru", 13.0766, 77.5577),
  o("Electronic City", "Bengaluru", 12.8488, 77.6483),
  o("Kalyan Nagar", "Bengaluru", 13.0221, 77.6403),
  o("Chikkabanavara", "Bengaluru", 13.0747, 77.5056),
  o("Hassan", "Hassan", 13.0302, 76.1745),
  o("Manyata Tech Park", "Bengaluru", 13.0483, 77.6211),
  o("Hassan", "Hassan", 13.0302, 76.1745),
  o("Panchamukhi", "Raichur", 16.0547, 76.9004), // approximate: pinned at the town/city centre
  o("Sira", "Tumakuru", 13.7409, 76.9057),
  o("Hiriyur", "Chitradurga", 13.9443, 76.6167),
  o("Harohalli", "Bengaluru", 12.6835, 77.4724),
  o("Kirloskar Layout", "Bengaluru", 13.067, 77.5009),
  o("Shivamogga", "Shivamogga", 13.9326, 75.575),
  o("Kanakagiri", "Koppal", 15.5697, 76.419),
  o("Tiptur", "Tumakuru", 13.2586, 76.4738),
  o("Bagalkot", "Bagalkot", 16.1793, 75.6999),
  o("Gauribidanur", "Chikkaballapur", 13.6135, 77.5131),
  o("Kukanur", "Koppal", 15.4903, 75.9935),
  o("Nayakanahatti", "Chitradurga", 14.4688, 76.5442),
  o("Shivamogga", "Shivamogga", 13.9326, 75.575),
  o("Ajjampura", "Chikkamagaluru", 13.7248, 76.0013),
  o("Hanumanal", "Koppal", 15.5748, 76.3118), // approximate: pinned at the town/city centre
  o("Ainapur", "Vijayapura", 16.8144, 75.8934), // approximate: pinned at the town/city centre
  o("Chitradurga", "Chitradurga", 14.3049, 76.5297),
  o("Gurugunta", "Raichur", 16.2876, 76.6303),
  o("Tumakuru", "Tumakuru", 13.4193, 76.881),
  o("Madhugiri", "Tumakuru", 13.6602, 77.2141),
  o("Pavagada", "Tumakuru", 14.1054, 77.275),
  o("Harohalli", "Bengaluru", 12.6835, 77.4724),
  o("Hoskote", "Bengaluru", 13.073, 77.7921),
  o("Marathahalli", "Bengaluru", 12.9553, 77.6984),
  o("Devanahalli", "Bengaluru", 13.2484, 77.7134),
  o("Devanahalli", "Bengaluru", 13.2484, 77.7134),
  o("Attibele", "Bengaluru", 12.7751, 77.7709),
  o("Charmadi", "Dakshina Kannada", 13.0591, 75.4298),
  o("Kunigal", "Tumakuru", 13.026, 77.0223),
  o("Ujire", "Dakshina Kannada", 12.9958, 75.3294),
  o("Raichur", "Raichur", 16.0547, 76.9004),
  o("Koppal", "Koppal", 15.5748, 76.3118),
  o("Industrial Area", "Tumakuru", 13.4852, 77.0364),
  o("Jigani", "Bengaluru", 12.7808, 77.641),
  o("Bommasandra", "Bengaluru", 12.816, 77.6892),
  o("Rajajinagar", "Bengaluru", 13.0005, 77.5497),
  o("Dharwad", "Dharwad", 15.3707, 75.1333),
  o("Bidadi", "Bengaluru", 12.7989, 77.387),
  o("Manvi", "Raichur", 15.9967, 77.0481),
  o("Bichale", "Raichur", 16.0547, 76.9004), // approximate: pinned at the town/city centre
  o("Haveri", "Haveri", 14.718, 75.3656),
  o("Sahakara Nagar", "Bengaluru", 13.0696, 77.5857),
  o("Hosakerehalli", "Bengaluru", 12.9299, 77.5374),
  o("Konanakunte", "Bengaluru", 12.8793, 77.5698),
  o("Hoskote", "Bengaluru", 13.073, 77.7921),
  o("Yediyur", "Tumakuru", 12.979, 76.8639),
  o("Tegur", "Chikkamagaluru", 13.4059, 75.6388), // approximate: pinned at the town/city centre
  o("Banavara", "Hassan", 13.4082, 76.1643),
  o("HAL", "Bengaluru", 12.9608, 77.6412),
  o("Muddebihal", "Vijayapura", 16.2554, 76.1624),
  o("Huliyar", "Tumakuru", 13.5833, 76.5333),
  o("Bidar", "Bidar", 18.0207, 77.2487),
  o("Bidadi", "Bengaluru", 12.7989, 77.387),
  o("Laggere", "Bengaluru", 13.0109, 77.5207),
  o("Hoskote", "Bengaluru", 13.073, 77.7921),
  o("Tumakuru", "Tumakuru", 13.4193, 76.881),
  o("Gangavati", "Koppal", 15.5262, 76.7824),
  o("Chikkamagaluru", "Chikkamagaluru", 13.4059, 75.6388),
  o("Shikaripura", "Shivamogga", 14.264, 75.3588),
  o("Arsikere", "Hassan", 13.3138, 76.2532),
  o("Kembhavi", "Yadgir", 16.6513, 76.5325),
  o("KB Cross", "Tumakuru", 13.3108, 76.6555),
  o("Budagumpa", "Koppal", 15.3937, 76.3133),
  o("Nidagundi", "Vijayapura", 16.3589, 75.9363),
  o("Athani", "Belagavi", 16.727, 75.0631),
  o("Sirwar", "Raichur", 16.0547, 76.9004), // approximate: pinned at the town/city centre
  o("Airport", "Bengaluru", 13.1976, 77.7075),
  o("Basavana Bagewadi", "Vijayapura", 16.5739, 75.9747),
  o("Ullal", "Bengaluru", 12.9546, 77.4788),
  o("Bheemasandra", "Tumakuru", 13.3429, 77.0674),
  o("Nidagundi", "Vijayapura", 16.3589, 75.9363),
  o("Arsikere", "Hassan", 13.3138, 76.2532),
  o("Kolar", "Kolar", 13.1805, 78.2669),
  o("Raichur", "Raichur", 16.0547, 76.9004),
  o("Mundargi", "Gadag", 15.2052, 75.884),
  o("Chikkanayakanahalli", "Tumakuru", 13.4191, 76.6203),
  o("Kalaburagi", "Kalaburagi", 17.2409, 76.7697),
  o("Tiptur", "Tumakuru", 13.2586, 76.4738),
  o("Byadgi", "Haveri", 14.6992, 75.4896),
  o("TC Palya", "Bengaluru", 13.0226, 77.7057),
  o("Koramangala", "Bengaluru", 12.9357, 77.6241),
  o("Bailhongal", "Belagavi", 15.8164, 74.8569),
  o("Nandini Layout", "Bengaluru", 13.0126, 77.5333),
  o("Vijayapura", "Vijayapura", 16.8144, 75.8934),
  o("Devara Hipparagi", "Vijayapura", 16.816, 76.0651),
  o("Surpur", "Yadgir", 16.5477, 76.738),
  o("Pattegarapalya", "Bengaluru", 12.9763, 77.5258),
  o("Agumbe", "Shivamogga", 13.5085, 75.0963),
  o("Belagavi", "Belagavi", 16.1588, 74.8889),
  o("Dunnasandra", "Bengaluru", 12.9768, 77.8165),
  o("Soraba", "Shivamogga", 14.379, 75.0938),
  o("Hassan", "Hassan", 13.0302, 76.1745),
  o("Rajajinagar", "Bengaluru", 13.0005, 77.5497),
  o("Hosadurga", "Chitradurga", 13.7988, 76.2831),
  o("Davanagere", "Davanagere", 14.2559, 75.8303),
  o("Bagalagunte", "Bengaluru", 13.0625, 77.4995),
  o("Hinkal", "Mysuru", 12.33, 76.6007),
  o("Malaghan", "Vijayapura", 16.5374, 75.7391),
  o("Bharath Nagar", "Bengaluru", 13.0015, 77.6307),
  o("KR Puram", "Bengaluru", 13.0005, 77.6755),
  o("Ranebennur", "Haveri", 14.6166, 75.6342),
  o("Sapthagiri Layout", "Bengaluru", 12.922, 77.5359),
  o("Andrahalli", "Bengaluru", 13.0197, 77.4889),
  o("Rukmini Nagar", "Bengaluru", 12.9768, 77.5901), // approximate: pinned at the town/city centre
];

export const mapsHref = (x: Outlet) =>
  x.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Karunaada Cafe ${x.area}, ${x.city}`)}`;

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Cities with this many outlets or more get their own /franchise/<city> page.
 *  Single-outlet cities would be thin pages, so they are left out until they grow. */
export const MIN_OUTLETS_FOR_CITY_PAGE = 3;

export const cityPages = [...new Set(outlets.map((x) => x.city))]
  .map((city) => ({ city, slug: slugify(city), outlets: outlets.filter((x) => x.city === city) }))
  .filter((c) => c.outlets.length >= MIN_OUTLETS_FOR_CITY_PAGE)
  .sort((a, b) => b.outlets.length - a.outlets.length);
