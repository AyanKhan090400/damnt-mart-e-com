export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // USD
  rating: number; // 0-5
  tag?: string;
  accent: string; // tailwind class suffix (e.g. "from-indigo-500")
};

export const products: Product[] = [
  {
    id: "p-aurora-mug",
    name: "Aurora Ceramic Mug",
    description: "Heat-retaining ceramic with a smooth glaze and a premium feel.",
    price: 18.99,
    rating: 4.7,
    tag: "Best Seller",
    accent: "from-indigo-500",
  },
  {
    id: "p-stellar-headphones",
    name: "Stellar Wireless Headphones",
    description: "Crisp audio, comfortable fit, and fast pairing for everyday listening.",
    price: 79.0,
    rating: 4.6,
    tag: "New",
    accent: "from-fuchsia-500",
  },
  {
    id: "p-nova-backpack",
    name: "Nova Everyday Backpack",
    description: "Water-resistant, lightweight, and built for commutes and weekends.",
    price: 54.5,
    rating: 4.5,
    accent: "from-emerald-500",
  },
  {
    id: "p-orbit-bottle",
    name: "Orbit Insulated Bottle",
    description: "Keeps drinks cold or hot for hours with a leak-proof design.",
    price: 24.75,
    rating: 4.4,
    accent: "from-sky-500",
  },
  {
    id: "p-comet-keyboard",
    name: "Comet Mechanical Keyboard",
    description: "Tactile switches and a clean layout for faster, happier typing.",
    price: 129.99,
    rating: 4.8,
    tag: "Limited",
    accent: "from-rose-500",
  },
  {
    id: "p-lumen-lamp",
    name: "Lumen Desk Lamp",
    description: "Soft, adjustable lighting that looks great and works even better.",
    price: 42.0,
    rating: 4.3,
    accent: "from-amber-500",
  },
];

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

