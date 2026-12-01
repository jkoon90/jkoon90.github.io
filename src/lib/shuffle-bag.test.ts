import assert from "node:assert/strict";
import { test } from "node:test";
import { createShuffleBag } from "./shuffle-bag.ts";

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test("yields every item once per round", () => {
  const items = [1, 2, 3, 4, 5, 6, 7];
  const bag = createShuffleBag(items, mulberry32(1));
  const seen = new Set<number>();
  for (let i = 0; i < items.length; i++) seen.add(bag.next());
  assert.equal(seen.size, 7);
});

test("no immediate repeat across rounds", () => {
  const bag = createShuffleBag([1, 2, 3, 4, 5, 6, 7], mulberry32(42));
  let prev = bag.next();
  let repeats = 0;
  for (let i = 0; i < 1000; i++) {
    const v = bag.next();
    if (v === prev) repeats++;
    prev = v;
  }
  assert.equal(repeats, 0);
});

test("single item", () => {
  const bag = createShuffleBag(["a"], mulberry32(3));
  for (let i = 0; i < 10; i++) assert.equal(bag.next(), "a");
});
