import assert from "node:assert/strict";
import test from "node:test";
import { projectContentRequests, projects } from "./projects.ts";

test("no unverified project is published", () => {
  assert.equal(projects.length, 0);
});

test("initial content requests cover CAD, website and church software", () => {
  assert.deepEqual(projectContentRequests.map((request) => request.id), ["cad-3d", "website", "church-software"]);
});

test("every content request specifies required details and imagery", () => {
  for (const request of projectContentRequests) {
    assert.ok(request.detailsRequired.length >= 5);
    assert.ok(request.image.size);
    assert.ok(request.image.ratio);
    assert.match(request.image.location, /^\/public\/images\/projects\//);
    assert.match(request.image.filename, /\.webp$/);
    assert.ok(request.image.alt);
  }
});
