import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bankExtra, emptyBooks, openBetCount, place, rerequestCount } from "./roulette.ts";

describe("rerequestCount / openBetCount", () => {
  it("is 1 open and 0 rerequest after place", () => {
    const books = emptyBooks(10_000_000n);
    const next = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      number: 17,
    });
    assert.equal(openBetCount(next), 1);
    assert.equal(rerequestCount(next), 0);
    assert.equal(bankExtra(100n) > 0n, true);
  });
});
