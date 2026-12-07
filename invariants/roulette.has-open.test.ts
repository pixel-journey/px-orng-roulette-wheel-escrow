import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  deliver,
  emptyBooks,
  hasOpenBets,
  isAllResolved,
  place,
} from "./roulette.ts";

// byte0 = 0x00 → pocket 0
const HEX =
  "0000000000000000000000000000000000000000000000000000000000000000";

describe("hasOpenBets / isAllResolved", () => {
  it("tracks open → resolved", () => {
    let books = emptyBooks(10_000_000n);
    assert.equal(hasOpenBets(books), false);
    assert.equal(isAllResolved(books), false);
    books = place(books, {
      id: "1",
      player: "alice",
      stake: "100",
      number: 7,
    });
    assert.equal(hasOpenBets(books), true);
    books = deliver(books, "1", HEX);
    assert.equal(hasOpenBets(books), false);
    assert.equal(isAllResolved(books), true);
  });
});
