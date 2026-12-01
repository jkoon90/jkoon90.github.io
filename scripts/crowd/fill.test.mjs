import test from "node:test";
import assert from "node:assert/strict";
import { floodFill, dilate } from "./fill.mjs";

const sum = (a) => a.reduce((s, v) => s + v, 0);

function square(w, h, x1, y1, x2, y2) {
  const g = new Uint8Array(w * h).fill(255);
  for (let x = x1; x <= x2; x++) {
    g[y1 * w + x] = 0;
    g[y2 * w + x] = 0;
  }
  for (let y = y1; y <= y2; y++) {
    g[y * w + x1] = 0;
    g[y * w + x2] = 0;
  }
  return g;
}

test("fills enclosed region only", () => {
  const g = square(10, 10, 2, 2, 7, 7);
  const m = floodFill(g, 10, 10, [4, 4], [0, 0, 10, 10], 200, []);
  assert.equal(sum(m), 16);
  assert.equal(m[0], 0);
});

test("never leaves bbox", () => {
  const g = new Uint8Array(100).fill(255);
  const m = floodFill(g, 10, 10, [1, 1], [0, 0, 3, 3], 200, []);
  assert.equal(sum(m), 9);
});

test("walls block leaks", () => {
  const g = square(10, 10, 2, 2, 7, 7);
  g[2 * 10 + 4] = 255; // gap in top edge
  const open = floodFill(g, 10, 10, [4, 4], [0, 0, 10, 10], 200, []);
  assert.equal(open[0], 1);
  const m = floodFill(g, 10, 10, [4, 4], [0, 0, 10, 10], 200, [[4, 2, 4, 2]]);
  assert.equal(m[0], 0);
  assert.equal(sum(m), 16);
});

test("seed on dark pixel fills nothing", () => {
  const g = square(10, 10, 2, 2, 7, 7);
  const m = floodFill(g, 10, 10, [2, 2], [0, 0, 10, 10], 200, []);
  assert.equal(sum(m), 0);
});

test("dilate grows by one px inside bbox", () => {
  const m = new Uint8Array(100);
  m[5 * 10 + 5] = 1;
  assert.equal(sum(dilate(m, 10, 10, [0, 0, 10, 10])), 5);
  const e = new Uint8Array(100);
  e[0] = 1;
  assert.equal(sum(dilate(e, 10, 10, [0, 0, 10, 10])), 3);
  const c = new Uint8Array(100);
  c[4 * 10 + 4] = 1;
  assert.equal(sum(dilate(c, 10, 10, [0, 0, 5, 5])), 3);
});
