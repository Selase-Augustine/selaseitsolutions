import assert from "node:assert/strict";
import test from "node:test";
import { clients } from "./clients.ts";

test("only the four named relationships are included", () => {
  assert.deepEqual(clients.map((client) => client.name), ["GCA Africa", "BB Brothers Limited", "Hallowell Homes GH", "St. Stephen Catholic Church"]);
});

test("the unnamed private school is not published", () => {
  assert.doesNotMatch(JSON.stringify(clients).toLowerCase(), /private school|name to be confirmed/);
});

test("unverified relationship details remain null", () => {
  for (const client of clients) {
    assert.equal(client.projectCategory, null);
    assert.equal(client.testimonial, null);
    assert.equal(client.caseStudyHref, null);
  }
});

test("every missing logo has complete requirements", () => {
  for (const client of clients) {
    assert.equal(client.logo.size, "1200 × 600 px");
    assert.equal(client.logo.ratio, "2:1");
    assert.equal(client.logo.location, "/public/images/clients/");
    assert.match(client.logo.filename, /\.webp$/);
    assert.ok(client.logo.alt);
  }
});
