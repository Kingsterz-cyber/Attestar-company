export const categories = [
  {
    id: "filters",
    name: "Filters & Filtration",
    description: "Cleaner systems. Better performance.",
    image: "/products/part-00.jpeg",
  },
  {
    id: "engine",
    name: "Engine Components",
    description: "At the heart of every power system.",
    image: "/products/part-27.jpeg",
  },
  {
    id: "electrical",
    name: "Electrical Components",
    description: "Control, protection and generation.",
    image: "/products/part-15.jpeg",
  },
  {
    id: "cooling",
    name: "Cooling Systems",
    description: "Manage heat. Maintain performance.",
    image: null,
  },
  {
    id: "fuel",
    name: "Fuel Systems",
    description: "Supporting efficient fuel delivery.",
    image: "/products/part-07.jpeg",
  },
  {
    id: "lubrication",
    name: "Lubrication Systems",
    description: "Protecting the moving parts.",
    image: "/products/part-09.jpeg",
  },
  {
    id: "starting",
    name: "Batteries & Starting",
    description: "A dependable start to every cycle.",
    image: "/products/part-26.jpeg",
  },
  {
    id: "belts",
    name: "Belts, Hoses & Seals",
    description: "Small components. Essential connections.",
    image: "/products/part-02.jpeg",
  },
];
export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  part: string;
  image: string;
  source: string;
  provisional: boolean;
  summary?: string;
  priceRWF?: number;
  priceStatus?: "indicative" | "demo";
  pricing?: {
    unitPrice: number;
    unit: string;
    status: "confirmed" | "demo" | "indicative" | "reference";
    reference?: {
      sourceUrl: string;
      originalUSD: number;
      usdToRWF: number;
      rateUrl: string;
      checkedOn: string;
    };
    tiers?: { minimum: number; unitPrice: number; kind: "bulk" | "wholesale" }[];
  };
};
const suppliedProducts: Product[] = [
  {
    id: "part-00",
    name: "Donaldson Fuel Filter",
    category: "filters",
    brand: "Donaldson",
    part: "P555095",
    image: "/products/part-00.jpeg",
    source:
      "P555095 Donaldson Filter _ Replacement fuel filter for applications calling for Donaldson P555095, with 9 micron media and M16 x 1_5 spin-on thread.jpeg",
    provisional: false,
    summary: "9 µm media · M16 × 1.5 spin-on thread",
    priceRWF: 45000,
    priceStatus: "indicative",
  },
  {
    id: "part-01",
    name: "Air Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-01.jpeg",
    source: "images (2).jpeg",
    provisional: true,
    priceRWF: 48000,
    priceStatus: "demo",
  },
  {
    id: "part-02",
    name: "Drive Belts",
    category: "belts",
    brand: "",
    part: "",
    image: "/products/part-02.jpeg",
    source: "images (14).jpeg",
    provisional: true,
  },
  {
    id: "part-03",
    name: "Fuel Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-03.jpeg",
    source: "images (4).jpeg",
    provisional: true,
  },
  {
    id: "part-04",
    name: "STC / ST Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: "/products/part-04.jpeg",
    source:
      "STC_ST 2kw 3kw 5kw Single Three Phase 100\u2229\u2510\u255c_Copper\u0393\u00c7\u00aa.jpeg",
    provisional: false,
  },
  {
    id: "part-05",
    name: "Spin-on Oil Filter",
    category: "lubrication",
    brand: "",
    part: "",
    image: "/products/part-05.jpeg",
    source: "images.jpeg",
    provisional: true,
  },
  {
    id: "part-06",
    name: "Engine Gear Assembly",
    category: "engine",
    brand: "",
    part: "",
    image: "/products/part-06.jpeg",
    source: "images (12).jpeg",
    provisional: true,
  },
  {
    id: "part-07",
    name: "Fuel Water Separator",
    category: "fuel",
    brand: "",
    part: "",
    image: "/products/part-07.jpeg",
    source: "images (10).jpeg",
    provisional: true,
    priceRWF: 85000,
    priceStatus: "demo",
  },
  {
    id: "part-08",
    name: "Fleetguard Hydraulic Filter",
    category: "filters",
    brand: "Fleetguard",
    part: "HF6604",
    image: "/products/part-08.jpeg",
    source: "images (6).jpeg",
    provisional: false,
    summary: "HF6604 · Hydraulic filter · Part number read from the supplied product image",
  },
  {
    id: "part-09",
    name: "Diesel Engine Oil Filter",
    category: "lubrication",
    brand: "",
    part: "JX0604",
    image: "/products/part-09.jpeg",
    source:
      "Oil Filter for Diesel Engine 2V80 KD2V80 Generator 10KW 12KW KDE12 KDF12000 Oil Filter KM376 JX0604.jpeg",
    provisional: false,
    priceRWF: 35000,
    priceStatus: "demo",
  },
  {
    id: "part-10",
    name: "MANN-FILTER Oil Filter",
    category: "lubrication",
    brand: "MANN-FILTER",
    part: "W 712/94",
    image: "/products/part-10.jpeg",
    source:
      "\u2568\u00a3\u2568\u00c9\u2568\u00ed\u2568\u00a2\u2568\u00bb\u2568\u00a5\u2568\u00bd\u2568\u00ff\u2560\u00e5 \u2568\u00f1\u2568\u00ff\u2568\u00a2\u2568\u00bc\u2568\u00f3\u2568\u00e1.jpeg",
    provisional: false,
    summary: "W 712/94 · Part number read from the supplied product image",
  },
  {
    id: "part-11",
    name: "Donaldson Hydraulic Filter",
    category: "filters",
    brand: "Donaldson",
    part: "P551553",
    image: "/products/part-11.jpeg",
    source: "images (1).jpeg",
    provisional: false,
    summary: "P551553 · Hydraulic filter · Part number read from the supplied product image",
  },
  {
    id: "part-12",
    name: "Lubricating Oil Filter",
    category: "lubrication",
    brand: "",
    part: "122-0833",
    image: "/products/part-12.jpeg",
    source: "images (3).jpeg",
    provisional: false,
    summary: "122-0833 · Part number read from the supplied product image",
  },
  {
    id: "part-13",
    name: "Type B Circuit Breaker",
    category: "electrical",
    brand: "",
    part: "",
    image: "/products/part-13.jpeg",
    source:
      "Fu\u2560\u00ear Typ B Erdschluss Fu\u2560\u00ear Stromkreisunterbrecher 63a 30ma Fu\u2560\u00ear Ev-ladesysteme.jpeg",
    provisional: false,
  },
  {
    id: "part-14",
    name: "Oil Filter",
    category: "lubrication",
    brand: "",
    part: "",
    image: "/products/part-14.jpeg",
    source: "images (11).jpeg",
    provisional: true,
  },
  {
    id: "part-15",
    name: "12V 120A Alternator",
    category: "electrical",
    brand: "",
    part: "3730027010",
    image: "/products/part-15.jpeg",
    source:
      "12V 120A Car Alternator for Hyundai Lester 23098 3730027010, Silent Generator, Diesel Generator Set.jpeg",
    provisional: false,
  },
  {
    id: "part-16",
    name: "Moulded Case Circuit Breaker",
    category: "electrical",
    brand: "",
    part: "",
    image: "/products/part-16.jpeg",
    source: "Disjuntor de Caixa Moldada - 80A Func\u2560\u00baa\u2560\u00e2o Break.jpeg",
    provisional: false,
  },
  {
    id: "part-17",
    name: "Hager RCCB",
    category: "electrical",
    brand: "Hager",
    part: "CDA240J",
    image: "/products/part-17.jpeg",
    source:
      "2x Hager Rccb Wy\u253c\u00e9a\u2560\u00bfcznik ro\u2560\u00fcz\u2560\u00e7nicowopra\u2560\u00bfdowy 1P+N 40A 30mA 6kA A CDA240J.jpeg",
    provisional: false,
  },
  {
    id: "part-18",
    name: "12V 80A Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: "/products/part-18.jpeg",
    source: "12v 80a Alternator Fits 1994-2007 Hino H06cti H06c-ti Industrial Diesel Engine.jpeg",
    provisional: false,
  },
  {
    id: "part-19",
    name: "Air Filter Cartridge",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-19.jpeg",
    source: "images (7).jpeg",
    provisional: true,
  },
  {
    id: "part-20",
    name: "Filter Canister",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-20.jpeg",
    source: "images (5).jpeg",
    provisional: true,
  },
  {
    id: "part-21",
    name: "Engine Gear Set",
    category: "engine",
    brand: "",
    part: "",
    image: "/products/part-21.jpeg",
    source: "images (13).jpeg",
    provisional: true,
  },
  {
    id: "part-22",
    name: "Industrial Air Filter",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-22.jpeg",
    source: "Industrial Air Filter Cartridges.jpeg",
    provisional: false,
  },
  {
    id: "part-23",
    name: "Crankshaft",
    category: "engine",
    brand: "",
    part: "",
    image: "/products/part-23.jpeg",
    source: "Crankshaft.jpeg",
    provisional: false,
  },
  {
    id: "part-24",
    name: "Donaldson Fuel Filter",
    category: "fuel",
    brand: "Donaldson",
    part: "P502149",
    image: "/products/part-24.jpeg",
    source: "images (9).jpeg",
    provisional: false,
    summary: "P502149 · Part number read from the supplied product image",
  },
  {
    id: "part-25",
    name: "130A Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: "/products/part-25.jpeg",
    source:
      "1x Lichtmaschine Generator 130a Fu\u2560\u00ear Toyota Corolla Hiace Iv H1 H2 Previa Rav 4.jpeg",
    provisional: false,
  },
  {
    id: "part-26",
    name: "YONHAN Battery Charger",
    category: "starting",
    brand: "YONHAN",
    part: "",
    image: "/products/part-26.jpeg",
    source: "Amazon_com_ YONHAN Battery Charger 10-Amp 12V and\u0393\u00c7\u00aa.jpeg",
    provisional: false,
  },
  {
    id: "part-27",
    name: "Engine Piston Assembly",
    category: "engine",
    brand: "",
    part: "1G486-21777",
    image: "/products/part-27.jpeg",
    source: "Engine Piston Assembly 1G486-21777 For Kubota V2403 Diesel Engine Parts.jpeg",
    provisional: false,
  },
  {
    id: "part-28",
    name: "Air Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: "/products/part-28.jpeg",
    source: "images (8).jpeg",
    provisional: true,
  },
  {
    id: "part-29",
    name: "CHINT Miniature Circuit Breaker",
    category: "electrical",
    brand: "CHINT",
    part: "NXB-63",
    image: "/products/part-29.jpeg",
    source:
      "CHNT CHINT MCB NXB-63 2P AC MCB C courbe 400V 10A 16A 20A 25A 32A 40A 63A Mini disjoncteur DZ47 Rail.jpeg",
    provisional: false,
  },
  {
    id: "part-30",
    name: "Oil Filter 070185ES",
    category: "lubrication",
    brand: "",
    part: "070185ES",
    image: "/products/part-30.jpeg",
    source:
      "070185ES Oil Filter Compatible with Generac Guardian 8-24kw Series Air-Cooled Home Standby Generators & Portable Outdoor Generators Replace# 070185E.jpeg",
    provisional: false,
  },
];

// Per-product editable demonstration values; never offers or stock promises.
const pricingById: Record<string, NonNullable<Product["pricing"]>> = {
  "part-00": { unitPrice: 45000, unit: "filter", status: "indicative" },
  "part-01": { unitPrice: 22000, unit: "filter", status: "demo" },
  "part-03": { unitPrice: 12000, unit: "filter", status: "demo" },
  "part-05": { unitPrice: 15000, unit: "filter", status: "demo" },
  "part-09": { unitPrice: 35000, unit: "filter", status: "demo" },
  "part-07": { unitPrice: 85000, unit: "separator", status: "demo" },
  "part-26": { unitPrice: 85000, unit: "battery", status: "demo" },
};
// External benchmarks are NOT Attestar prices; exclude shipping, taxes and import costs.
export const referenceExchangeRate = {
  usdToRWF: 1479.66,
  sourceUrl: "https://www.xe.com/currencyconverter/convert/?Amount=1&From=USD&To=RWF",
  checkedOn: "2026-12-20",
};
const externalReferences = [
  {
    id: "part-00",
    usd: 14.9,
    url: "https://greatamericaninc.com/p/706680-donaldson-p555095-fuel-filter/v/706681",
  },
  {
    id: "part-08",
    usd: 71.3,
    url: "https://shop.moderngroup.com/hf6604-hydraulic-filter-spin-on/",
  },
  {
    id: "part-11",
    usd: 10.95,
    url: "https://www.1877forparts.com/donaldson-p551553-hydraulic-filter/",
  },
  {
    id: "part-12",
    usd: 24.99,
    url: "https://www.campingworld.com/cummins-122-0833-onan-oil-filter-diesel-22040.html",
  },
  { id: "part-24", usd: 28.48, url: "https://www.motion.com/products/sku/12021056" },
];
for (const r of externalReferences)
  pricingById[r.id] = {
    unitPrice: Math.round(r.usd * referenceExchangeRate.usdToRWF),
    unit: "filter",
    status: "reference",
    reference: {
      sourceUrl: r.url,
      originalUSD: r.usd,
      usdToRWF: referenceExchangeRate.usdToRWF,
      rateUrl: referenceExchangeRate.sourceUrl,
      checkedOn: referenceExchangeRate.checkedOn,
    },
  };
export const products: Product[] = suppliedProducts.map((p) => {
  const pricing = pricingById[p.id];
  return pricing ? { ...p, pricing } : p;
});

const homepageFeaturedIds = ["part-00", "part-02", "part-04", "part-05", "part-06", "part-07"];

export function homepageProducts(query = "", category = "") {
  if (query.trim() || category) return filterProducts(query, category).slice(0, 6);
  return homepageFeaturedIds.flatMap((id) => {
    const product = products.find((item) => item.id === id);
    return product ? [product] : [];
  });
}

export function filterProducts(query: string, category = "", brand = "") {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!brand || p.brand === brand) &&
      words.every((word) =>
        `${p.name} ${p.part} ${p.brand} ${categories.find((c) => c.id === p.category)?.name ?? ""}`
          .toLowerCase()
          .includes(word),
      ),
  );
}
export function categoryName(id: string) {
  return categories.find((c) => c.id === id)?.name ?? id;
}
