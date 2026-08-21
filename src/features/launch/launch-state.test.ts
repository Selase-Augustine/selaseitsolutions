import assert from "node:assert/strict";
import test from "node:test";
import { getLaunchPhase, parseLaunchConfig } from "./launch-state.ts";

const config = { enabled: true, launchDate: "2026-08-21T12:00:00Z", windowEnd: "2026-08-21T13:00:00Z" };

test("disabled launch displays the website", () => assert.equal(getLaunchPhase({ ...config, enabled: false }, Date.parse(config.launchDate)), "normal"));
test("time before launch displays pre-launch", () => assert.equal(getLaunchPhase(config, Date.parse(config.launchDate) - 1), "prelaunch"));
test("launch window displays countdown", () => {
  assert.equal(getLaunchPhase(config, Date.parse(config.launchDate)), "countdown");
  assert.equal(getLaunchPhase(config, Date.parse(config.windowEnd)), "countdown");
});
test("time after window displays website", () => assert.equal(getLaunchPhase(config, Date.parse(config.windowEnd) + 1), "normal"));
test("invalid configuration fails open", () => {
  assert.equal(getLaunchPhase({ ...config, launchDate: "" }), "normal");
  assert.equal(getLaunchPhase({ ...config, windowEnd: "2025-01-01T00:00:00Z" }), "normal");
});
test("parser enables only explicit true", () => assert.deepEqual(parseLaunchConfig({ NEXT_PUBLIC_LAUNCH_ENABLED: "TRUE" }), { enabled: true, launchDate: "", windowEnd: "" }));
