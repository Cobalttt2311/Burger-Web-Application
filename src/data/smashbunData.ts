export type CategoryId =
  | "all"
  | "signature-burgers"
  | "sides-fries"
  | "drinks-shakes"
  | "combo-party";

export interface CategoryCardItem {
  id: Exclude<CategoryId, "all">;
  titleTop: string;
  titleBottom: string;
  shortLabel: string;
  description: string;
  image: string;
}

export interface HeroUspStep {
  number: string;
  title: string;
  description: string;
}

export interface BrandUspItem {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  description: string;
  price: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_USP_STEPS: HeroUspStep[] = [
  {
    number: "01",
    title: "FRESHLY SMASHED",
    description: "100% fresh beef patties smashed on a 250°C griddle for crispy caramelized edges.",
  },
  {
    number: "02",
    title: "HOMEMADE BRIOCHE",
    description: "Soft butter-toasted brioche buns baked fresh every morning.",
  },
  {
    number: "03",
    title: "MADE TO ORDER",
    description: "Cooked fresh on every order with melted cheddar and signature house sauce.",
  },
];

export const POPULAR_CATEGORIES: CategoryCardItem[] = [
  {
    id: "signature-burgers",
    titleTop: "SIGNATURE",
    titleBottom: "BURGERS",
    shortLabel: "Signature Burgers",
    description:
      "Fresh beef patties smashed crisp on the edges, layered with melted cheddar, tangy pickles, house sauce, and warm toasted brioche buns.",
    image: "/images/double-cheese.webp",
  },
  {
    id: "sides-fries",
    titleTop: "GOLDEN",
    titleBottom: "SIDES & FRIES",
    shortLabel: "Sides & Fries",
    description:
      "Golden crispy french fries tossed in aromatic truffle oil, grated parmesan cheese, and fresh chopped parsley.",
    image: "/images/golden-truffle.webp",
  },
  {
    id: "drinks-shakes",
    titleTop: "COLD & CREAMY",
    titleBottom: "DRINKS & SHAKES",
    shortLabel: "Drinks & Shakes",
    description:
      "Thick chocolate milkshakes topped with whipped cream alongside freshly brewed iced lemon tea.",
    image: "/images/ice-choco.webp",
  },
  {
    id: "combo-party",
    titleTop: "COMBO &",
    titleBottom: "PARTY BOX",
    shortLabel: "Combo & Party Box",
    description:
      "Value-packed boxes filled with assorted smash burgers, crispy golden fries, and signature dipping sauces.",
    image: "/images/pack.webp",
  },
];

export const MENU_CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "signature-burgers", label: "Smash Burgers" },
  { id: "sides-fries", label: "Sides & Fries" },
  { id: "drinks-shakes", label: "Drinks & Shakes" },
  { id: "combo-party", label: "Party Box" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "classic-smash",
    name: "The Classic Smash",
    category: "signature-burgers",
    description: "Single smashed beef patty, melted american cheddar, pickles, onion, brioche bun & house sauce.",
    price: "Rp28.000",
    image: "/images/classic-smash.webp",
  },
  {
    id: "double-smash-cheese",
    name: "The Double Cheese",
    category: "signature-burgers",
    description: "Double crispy-edge beef patties, double melted cheddar, caramelized onions & homemade brioche.",
    price: "Rp42.000",
    image: "/images/double-cheese.webp",
  },
  {
    id: "spicy-jalapeno-smash",
    name: "Spicy Jalapeño Smash",
    category: "signature-burgers",
    description: "Smashed beef patty, sliced fresh jalapeños, melted cheddar & smoky spicy mayo.",
    price: "Rp36.000",
    image: "/images/jalapeno.webp",
  },
  {
    id: "crispy-chicken-bun",
    name: "Crispy Chicken Brioche",
    category: "signature-burgers",
    description: "Seasoned crispy chicken fillet, creamy coleslaw, pickles & butter-toasted brioche bun.",
    price: "Rp32.000",
    image: "/images/crispy-chicken.webp",
  },
  {
    id: "truffle-fries",
    name: "Golden Truffle Fries",
    category: "sides-fries",
    description: "Crispy golden fries drizzled with truffle oil, grated parmesan & fresh parsley.",
    price: "Rp22.000",
    image: "/images/golden-truffle.webp",
  },
  {
    id: "choco-milkshake",
    name: "Rich Choco Milkshake",
    category: "drinks-shakes",
    description: "Thick creamy Belgian chocolate milkshake finished with whipped cream & dark chocolate drizzle.",
    price: "Rp24.000",
    image: "/images/ice-choco.webp",
  },
  {
    id: "iced-lemon-tea",
    name: "Fresh Iced Lemon Tea",
    category: "drinks-shakes",
    description: "Freshly brewed iced tea with real squeezed lemon slices & fresh mint.",
    price: "Rp15.000",
    image: "/images/lemon.webp",
  },
  {
    id: "party-box-6",
    name: "Atelier Bun Party Box (6 Pcs)",
    category: "combo-party",
    description: "6 assorted Smash Burgers, 2 large crispy fries & 2 signature dipping sauces.",
    price: "Rp185.000",
    image: "/images/pack.webp",
  },
];

export const BRAND_USPS: BrandUspItem[] = [
  {
    id: "fresh-smash",
    title: "Freshly Smashed to Order",
    description: "Pressed fresh on a 250°C griddle the moment you order.",
    detail:
      "We never pre-cook our patties. High-heat smashing creates crispy caramelized lace edges while locking in juicy beef flavor inside.",
  },
  {
    id: "brioche-bun",
    title: "Homemade Brioche Bun",
    description: "Baked fresh daily and butter-toasted to golden perfection.",
    detail:
      "Our brioche buns are pillowy soft yet sturdy enough to hold double patties, melted cheddar, and house sauce without falling apart.",
  },
  {
    id: "halal-100",
    title: "100% Halal & Fresh Ingredients",
    description: "Selected fresh beef, halal cheese, and zero preservatives.",
    detail:
      "Every ingredient is sourced from certified Halal suppliers and prepared fresh daily with no artificial preservatives.",
  },
  {
    id: "honest-pricing",
    title: "Honest Everyday Pricing",
    description: "Artisan smash burger quality starting from Rp28.000.",
    detail:
      "Order directly via WhatsApp for our store-direct prices—always fresher and more affordable than third-party markups.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Are all Atelier Bun menu items 100% Halal?",
    answer:
      "Yes, 100% Halal. We strictly use certified Halal fresh beef, cheese, and sauces with zero non-halal ingredients in our kitchen.",
  },
  {
    question: "How can I order for Delivery or Takeaway?",
    answer:
      "Tap the Order button in the top-right corner to order directly via WhatsApp at store prices, or find us on GoFood, GrabFood, and ShopeeFood.",
  },
  {
    question: "Do you accept bulk Party Box orders?",
    answer:
      "Yes! For Party Box orders of more than 15 burgers, please reach out via WhatsApp at least 1 day in advance so we can prepare everything fresh and warm.",
  },
];
