import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { bankExtra, emptyBooks, openBetCount, place, straightPayout } from "./roulette.ts";

describe("bankExtra / openBetCount", () => {
  it("stake 100 reserves 3428 and open count is 1 after place", () => {
    // 100 * 36 * 9800 / 10000 = 35280; extra = 35280 - 100 = 35180? Wait recalculate:
    // 100 * 36 = 3600; * 9800 = 35280000; / 10000 = 3528; extra = 3528 - 100 = 3428
    assert.equal(straightPayout(100n), 3528n);
    assert.equal(bankExtra(100n), 3428n);
    let books = emptyBooks(10_000n);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      number: 17,
    });
    assert.equal(openBetCount(books), 1);
    assert.equal(books.reserved, "3428");
  });
});
