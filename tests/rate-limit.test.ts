import test from "node:test";
import assert from "node:assert/strict";
import { checkRateLimit } from "../src/lib/rate-limit";

test("checkRateLimit enforces max 5 attempts per window in memory fallback", async () => {
  const id = `test-user-${Date.now()}@example.com`;
  for (let i = 0; i < 5; i++) {
    const res = await checkRateLimit("login", id);
    assert.equal(res.ok, true);
    assert.equal(res.remaining, 4 - i);
  }
  const blocked = await checkRateLimit("login", id);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.remaining, 0);
});
