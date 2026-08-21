import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryMessage, buildWhatsAppUrl, validateEnquiry } from "./enquiry.ts";

const enquiry = {
  audience: "Business",
  businessType: "Artisan",
  goal: "Increase my business visibility",
  problem: "Customers cannot easily find us online",
  solution: "Website development",
  details: "I want customers to find my business online.",
  name: "Kwame Mensah",
  whatsapp: "+233 20 000 0000",
};

test("message includes selected context and contact", () => {
  const message = buildEnquiryMessage(enquiry);
  assert.match(message, /Client Type: Business/);
  assert.match(message, /Business Type: Artisan/);
  assert.match(message, /Possible Solution: Website development/);
  assert.match(message, /Name: Kwame Mensah/);
});

test("WhatsApp URL strips number formatting and encodes the message", () => {
  const url = buildWhatsAppUrl("+233 20 000 0000", "Hello & welcome");
  assert.equal(url, "https://wa.me/233200000000?text=Hello%20%26%20welcome");
});

test("validation catches missing contact and configuration", () => {
  const errors = validateEnquiry({ ...enquiry, name: "", whatsapp: "123" }, "");
  assert.ok(errors.name);
  assert.ok(errors.whatsapp);
  assert.ok(errors.configuration);
});
