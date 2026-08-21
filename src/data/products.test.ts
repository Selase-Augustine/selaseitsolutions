import assert from "node:assert/strict";
import test from "node:test";
import { productContentRequests, products } from "./products.ts";

test("no unverified product is published", () => {
  assert.equal(products.length, 0);
});

test("store requests cover only the five product categories in the brief", () => {
  assert.deepEqual(productContentRequests.map((item) => item.category), [
    "Laptop batteries",
    "Laptop chargers",
    "Energizer batteries",
    "Computer accessories",
    "Selected IT accessories",
  ]);
});

test("every product request includes a complete image target", () => {
  for (const item of productContentRequests) {
    assert.match(item.filename, /\.webp$/);
    assert.ok(item.alt);
  }
});
