import assert from "node:assert/strict";
import test from "node:test";
import { team } from "./team.ts";

test("formal founder name is preserved exactly", () => {
  const founder = team.find((member) => member.role === "Founder");
  assert.equal(founder?.name, "Augustine Selase Adotri");
  assert.doesNotMatch(founder?.name || "", /^Dr\./);
});

test("unverified team names and profiles remain empty", () => {
  const pending = team.filter((member) => member.role !== "Founder");
  assert.ok(pending.length >= 2);
  for (const member of pending) {
    assert.equal(member.name, null);
    assert.equal(member.profile, null);
  }
});

test("every team record contains complete image requirements", () => {
  for (const member of team) {
    assert.ok(member.image.size);
    assert.ok(member.image.ratio);
    assert.equal(member.image.location, "/public/images/team/");
    assert.match(member.image.filename, /\.webp$/);
    assert.ok(member.image.alt);
  }
});
