import assert from "node:assert/strict";
import test from "node:test";
import { buildProductOrderMessage, buildProductWhatsAppUrl, validateProductOrder } from "./order.ts";

test("product order message follows the approved WhatsApp format", () => {
  const message = buildProductOrderMessage({ product: "Laptop chargers", quantity: 1 });
  assert.match(message, /Product:\nLaptop chargers/);
  assert.match(message, /Quantity:\n1/);
  assert.match(message, /Please confirm availability and price\./);
});

test("product WhatsApp URL sanitises the number and encodes the message", () => {
  const url = buildProductWhatsAppUrl("+233 20 000 0000", "Laptop charger & battery");
  assert.equal(url, "https://wa.me/233200000000?text=Laptop%20charger%20%26%20battery");
});

test("product order validation rejects missing product, invalid quantity and missing configuration", () => {
  assert.deepEqual(validateProductOrder({ product: "", quantity: 0 }, ""), {
    product: "Choose a product category.",
    quantity: "Enter a quantity from 1 to 99.",
    configuration: "WhatsApp ordering is not configured yet. Please use the contact page.",
  });
});
