export type Allergen = "gluten" | "dairy" | "egg" | "nuts" | "soy";

export interface Flavor {
  id: string;
  name: string;
  tag: string;
  price: number;
  badge?: "bestseller" | "new" | "weekend";
  notes: string;
  fillings: string[];
  toppings: string[];
  allergens: Allergen[];
  glaze: string;
  filling: string;
  sprinkles: string[];
  kcal: number;
}

export const FLAVORS: Flavor[] = [
  {
    id: "vanilla-cloud",
    name: "Vanilla Cloud",
    tag: "The gentle one",
    price: 3.4,
    notes: "Madagascan vanilla custard under a soft whipped-glaze cloud, finished with vanilla-sugar pearls.",
    fillings: ["Madagascan vanilla custard", "Whipped white-chocolate cream"],
    toppings: ["Vanilla bean glaze", "Vanilla-sugar pearls"],
    allergens: ["gluten", "dairy", "egg", "soy"],
    glaze: "#FFF3DC",
    filling: "#F2CE6E",
    sprinkles: ["#E8B4C0", "#E9C46A", "#C6864A"],
    kcal: 390,
  },
  {
    id: "salted-caramel",
    name: "Salted Caramel Crunch",
    tag: "The famous one",
    price: 3.6,
    badge: "bestseller",
    notes: "Burnt-sugar custard with a salty edge, caramel shards that shatter, and a flake of Maldon on top.",
    fillings: ["Salted caramel custard", "Burnt-caramel cream"],
    toppings: ["Caramel glaze", "Caramel shards", "Maldon sea salt"],
    allergens: ["gluten", "dairy", "egg"],
    glaze: "#D98E45",
    filling: "#B96F2A",
    sprinkles: ["#FFF3DC", "#7A4A1E", "#F8E3B0"],
    kcal: 440,
  },
  {
    id: "pistachio-rose",
    name: "Pistachio Rose",
    tag: "The pretty one",
    price: 3.8,
    badge: "new",
    notes: "Sicilian pistachio cream with a whisper of rosewater glaze and a green confetti of crushed nuts.",
    fillings: ["Sicilian pistachio cream", "Rosewater mascarpone"],
    toppings: ["Blush rose glaze", "Crushed roasted pistachios", "Dried rose petals"],
    allergens: ["gluten", "dairy", "egg", "nuts"],
    glaze: "#F5CDC8",
    filling: "#9DB380",
    sprinkles: ["#7E9464", "#E89AA4", "#FFF3DC"],
    kcal: 420,
  },
  {
    id: "dark-cocoa",
    name: "Dark Cocoa Honeycomb",
    tag: "The midnight one",
    price: 3.7,
    notes: "70% dark chocolate cream, a bitter cocoa glaze, and honeycomb shards that dissolve into crackle.",
    fillings: ["70% dark chocolate cream", "Cocoa nib praliné"],
    toppings: ["Bitter cocoa glaze", "Honeycomb shards", "Cocoa nibs"],
    allergens: ["gluten", "dairy", "egg", "soy"],
    glaze: "#59382A",
    filling: "#7A4E36",
    sprinkles: ["#F2CE6E", "#FFF3DC", "#D98E45"],
    kcal: 450,
  },
  {
    id: "strawberry-jam",
    name: "Strawberry Jam Ring",
    tag: "The sunshine one",
    price: 3.6,
    notes: "A heart of slow-cooked strawberry jam, mascarpone cream, and strawberry-dust sugar on the rim.",
    fillings: ["Slow-cooked strawberry jam", "Light mascarpone cream"],
    toppings: ["Strawberry glaze", "Strawberry-dust sugar", "Freeze-dried berry flakes"],
    allergens: ["gluten", "dairy", "egg"],
    glaze: "#EE9AA4",
    filling: "#D95F70",
    sprinkles: ["#FFF3DC", "#B23B4E", "#F8D9DD"],
    kcal: 400,
  },
  {
    id: "maple-pecan",
    name: "Maple Pecan",
    tag: "The autumn one",
    price: 3.8,
    notes: "Canadian maple cream with candied pecans pressed into a toasty maple glaze. Hug in pastry form.",
    fillings: ["Maple butter cream", "Brown-butter custard"],
    toppings: ["Toasty maple glaze", "Candied pecans", "Demerara crunch"],
    allergens: ["gluten", "dairy", "egg", "nuts"],
    glaze: "#E3A85C",
    filling: "#C07F36",
    sprinkles: ["#8A5A33", "#FFF3DC", "#5E3A1E"],
    kcal: 460,
  },
  {
    id: "lemon-meringue",
    name: "Lemon Meringue",
    tag: "The zesty one",
    price: 3.6,
    notes: "Sharp Amalfi lemon curd balanced by torched meringue drops — sunshine with a toasted top.",
    fillings: ["Amalfi lemon curd", "Vanilla chantilly"],
    toppings: ["Torched meringue drops", "Lemon-zest sugar", "Lemon glaze"],
    allergens: ["gluten", "dairy", "egg"],
    glaze: "#F8E38A",
    filling: "#E9C84F",
    sprinkles: ["#FFFDF4", "#E9A93D", "#EFD9A7"],
    kcal: 380,
  },
  {
    id: "cinnamon-sugar",
    name: "Cinnamon Sugar Classic",
    tag: "The old soul",
    price: 3.2,
    badge: "weekend",
    notes: "Warm cinnamon butter swirled through the layers, edges rolled in demerara. Saturdays & Sundays only.",
    fillings: ["Cinnamon butter swirl", "Brown-sugar custard"],
    toppings: ["Demerara sugar crust", "Ceylon cinnamon dust"],
    allergens: ["gluten", "dairy", "egg"],
    glaze: "#E0B183",
    filling: "#C98A4B",
    sprinkles: ["#8A5A33", "#B4763A", "#FFF3DC"],
    kcal: 410,
  },
];

export const flavorById = (id: string) => FLAVORS.find((f) => f.id === id);

/* ---------- boxes ---------- */
export const BOXES = [
  { size: 4, price: 12.5, note: "Any 4 cronuts" },
  { size: 6, price: 17.5, note: "Any 6 cronuts" },
] as const;

/* ---------- delivery zones ---------- */
export interface Zone {
  outward: string;
  area: string;
  fee: number;
  freeOver: number;
  eta: string;
}

export const ZONES: Zone[] = [
  { outward: "NW1", area: "Camden & Primrose Hill", fee: 1.5, freeOver: 15, eta: "20–30 min" },
  { outward: "NW5", area: "Kentish Town", fee: 1.5, freeOver: 15, eta: "20–30 min" },
  { outward: "NW8", area: "Regent's Park", fee: 2.0, freeOver: 18, eta: "25–35 min" },
  { outward: "NW3", area: "Hampstead", fee: 2.5, freeOver: 20, eta: "30–40 min" },
  { outward: "NW6", area: "West Hampstead", fee: 2.5, freeOver: 20, eta: "30–40 min" },
  { outward: "N1", area: "Islington", fee: 2.5, freeOver: 20, eta: "30–40 min" },
  { outward: "N19", area: "Upper Holloway", fee: 2.0, freeOver: 18, eta: "30–40 min" },
  { outward: "W1", area: "West End", fee: 3.5, freeOver: 25, eta: "40–55 min" },
];

const OUTWARD_RE = /^([A-Z]{1,2}\d[A-Z\d]?)/;

export function findZone(postcode: string): Zone | null {
  const cleaned = postcode.toUpperCase().replace(/\s+/g, "");
  const m = cleaned.match(OUTWARD_RE);
  if (!m) return null;
  return ZONES.find((z) => z.outward === m[1]) ?? null;
}

export function validPostcode(postcode: string): boolean {
  return /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(postcode.trim());
}

/* ---------- hours ---------- */
export const HOURS = [
  { day: "Monday", time: "Resting day", closed: true },
  { day: "Tuesday", time: "7:30 – 16:00", closed: false },
  { day: "Wednesday", time: "7:30 – 16:00", closed: false },
  { day: "Thursday", time: "7:30 – 16:00", closed: false },
  { day: "Friday", time: "7:30 – 16:00", closed: false },
  { day: "Saturday", time: "8:00 – 17:00", closed: false },
  { day: "Sunday", time: "8:00 – 14:00", closed: false },
];

export const BAKERY = {
  name: "Coil & Crumb",
  line1: "14 Butter Lane",
  line2: "Camden, London NW1 8QS",
  phone: "020 7946 0812",
  email: "hello@coilandcrumb.co.uk",
  instagram: "@coilandcrumb",
  landmark: "Two doors down from the yellow bike shop, opposite Primrose Hill gate.",
};

/* ---------- helpers ---------- */
export const fmt = (n: number) => `£${n.toFixed(2)}`;

export const ALLERGEN_META: Record<Allergen, { label: string; short: string }> = {
  gluten: { label: "Contains gluten (wheat)", short: "Gluten" },
  dairy: { label: "Contains dairy", short: "Dairy" },
  egg: { label: "Contains egg", short: "Egg" },
  nuts: { label: "Contains tree nuts", short: "Nuts" },
  soy: { label: "Contains soya", short: "Soya" },
};
