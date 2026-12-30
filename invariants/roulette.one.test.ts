import assert from "node:assert/strict";
import test from "node:test";
import { bankExtra, pocketFromByte, straightPayout } from "./roulette.ts";

test("a stake of 1 pays 35, and byte 221 is pocket 36", () => {
  assert.equal(straightPayout(1n), 35n);
  assert.equal(bankExtra(1n), 34n);
  assert.equal(37 * 6, 222);
  assert.equal(pocketFromByte(221), 36);
  assert.equal(pocketFromByte(222), "reject");
});
