import assert from "node:assert/strict";
import test from "node:test";
import { audiences } from "./solutions.ts";

test("solutions include exactly the four approved audiences", () => {
  assert.deepEqual(audiences.map((audience) => audience.id).toSorted(), ["business", "church", "individual", "ngo"]);
});

test("every audience goal has challenges with possible solutions", () => {
  for (const audience of audiences) {
    assert.ok(audience.goals.length > 0);
    for (const goal of audience.goals) {
      assert.ok(goal.challenges.length > 0);
      for (const challenge of goal.challenges) {
        assert.ok(challenge.label);
        assert.ok(challenge.solution);
      }
    }
  }
});

test("solution copy does not promise more customers", () => {
  const content = JSON.stringify(audiences).toLowerCase();
  assert.doesNotMatch(content, /we will get you more customers/);
});
