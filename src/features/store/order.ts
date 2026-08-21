import type { ProductOrderRequest } from "@/types/products";

export type ProductOrderErrors = Partial<Record<"product" | "quantity" | "configuration", string>>;

export function validateProductOrder(order: ProductOrderRequest, configuredNumber: string): ProductOrderErrors {
  const errors: ProductOrderErrors = {};
  if (!order.product.trim()) errors.product = "Choose a product category.";
  if (!Number.isInteger(order.quantity) || order.quantity < 1 || order.quantity > 99) errors.quantity = "Enter a quantity from 1 to 99.";
  if (configuredNumber.replace(/\D/g, "").length < 7) errors.configuration = "WhatsApp ordering is not configured yet. Please use the contact page.";
  return errors;
}

export function buildProductOrderMessage(order: ProductOrderRequest) {
  return [
    "Hello Selase I.T. Solutions,",
    "",
    "I would like to order:",
    "",
    "Product:",
    order.product.trim(),
    "",
    "Quantity:",
    String(order.quantity),
    "",
    "Please confirm availability and price.",
  ].join("\n");
}

export function buildProductWhatsAppUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
