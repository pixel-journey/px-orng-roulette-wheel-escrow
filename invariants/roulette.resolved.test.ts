import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { emptyBooks, openBetCount, place, resolvedBetCount } from "./roulette.ts";

describe("resolvedBetCount", () => {
  it("is 0 after place", () => {
    let books = emptyBooks(10_000_000n);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      number: 17,
    });
    assert.equal(openBetCount(books), 1);
    assert.equal(resolvedBetCount(books), 0);
  });
});
