export type ProductAvailability = "In stock" | "Limited" | "Out of stock" | "Pre-order";

export type ProductImage = {
  src: string;
  size: string;
  ratio: string;
  location: string;
  filename: string;
  alt: string;
};

export type PublishedProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  priceGhs: number;
  availability: ProductAvailability;
  image: ProductImage;
};

export type ProductContentRequest = {
  id: string;
  category: string;
  filename: string;
  alt: string;
};

export type ProductOrderRequest = {
  product: string;
  quantity: number;
};

