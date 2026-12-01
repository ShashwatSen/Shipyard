export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper designed for daily road miles.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
    image: "/images/wave-runner.png",
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4ecb8d",
    description:
      "Rugged trail runners featuring deep multi-directional lugs, a protective rock plate, and water-repellent mesh.",
    specs: [
      "4mm Vibram lugs",
      "Water-repellent mesh",
      "Rock plate",
      "355g per shoe",
    ],
    image: "/images/trail-blazer.png",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact true-wireless earbuds with active noise cancellation, custom 11mm drivers, and an eight-hour battery.",
    specs: [
      "Active noise cancel",
      "8h battery (32h w/ case)",
      "USB-C fast charge",
      "IPX4 sweatproof",
    ],
    image: "/images/pulse-buds.png",
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff7a59",
    description:
      "A palm-sized Bluetooth speaker engineered with passive radiators for 360-degree sound indoors or outdoors.",
    specs: [
      "360° audio",
      "12h battery life",
      "IP67 waterproof",
      "Bluetooth 5.3",
    ],
    image: "/images/echo-speaker.png",
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#38bdf8",
    description:
      "An all-day GPS smartwatch with an AMOLED display, continuous heart-rate monitoring, and multi-sport tracking.",
    specs: [
      "AMOLED always-on display",
      "Built-in GPS",
      "7-day battery",
      "5ATM water resistance",
    ],
    image: "/images/time-keeper.png",
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#f472b6",
    description:
      "A distraction-free health and sleep band that tracks recovery, steps, and workouts without constant notifications.",
    specs: [
      "Sleep & HRV tracking",
      "14-day battery",
      "Ultra-light 18g",
      "iOS & Android sync",
    ],
    image: "/images/focus-band.png",
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#fbbf24",
    description:
      "A high-density 10,000mAh GaN portable battery pack capable of fast-charging phones, tablets, and ultrabooks.",
    specs: [
      "10,000mAh capacity",
      "45W USB-C PD",
      "Dual USB-C + USB-A",
      "LED charge indicator",
    ],
    image: "/images/power-brick.png",
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#f87171",
    description:
      "A thumb-sized magnetic action camera that shoots stabilized 4K video hands-free wherever you clip it.",
    specs: [
      "4K 60fps video",
      "Electronic stabilization",
      "Magnetic mount",
      "Waterproof to 10m",
    ],
    image: "/images/clip-cam.png",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProducts(): Product[] {
  return products;
}
