import type { ProductContentRequest, PublishedProduct } from "@/types/products";

// Publish only verified inventory with an approved image, price and availability.
export const products: PublishedProduct[] = [];

export const productContentRequests: ProductContentRequest[] = [
  { id: "laptop-batteries", category: "Laptop batteries", filename: "laptop-batteries.webp", alt: "Approved laptop batteries available from Selase I.T. Solutions" },
  { id: "laptop-chargers", category: "Laptop chargers", filename: "laptop-chargers.webp", alt: "Approved laptop chargers available from Selase I.T. Solutions" },
  { id: "energizer-batteries", category: "Energizer batteries", filename: "energizer-batteries.webp", alt: "Approved Energizer batteries available from Selase I.T. Solutions" },
  { id: "computer-accessories", category: "Computer accessories", filename: "computer-accessories.webp", alt: "Approved computer accessories available from Selase I.T. Solutions" },
  { id: "selected-it-accessories", category: "Selected IT accessories", filename: "selected-it-accessories.webp", alt: "Approved IT accessories available from Selase I.T. Solutions" },
];
