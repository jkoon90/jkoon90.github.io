// 원본 선화에서 닫힌 영역을 flood fill 한다. 재귀 없이 스택 반복문만 사용.

function drawLine(set, x1, y1, x2, y2) {
  // Bresenham
  let dx = Math.abs(x2 - x1);
  let dy = -Math.abs(y2 - y1);
  const sx = x1 < x2 ? 1 : -1;
  const sy = y1 < y2 ? 1 : -1;
  let err = dx + dy;
  let x = x1;
  let y = y1;
  for (;;) {
    set(x, y);
    if (x === x2 && y === y2) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y += sy;
    }
  }
}

export function floodFill(gray, width, height, seed, bbox, threshold, walls) {
  const mask = new Uint8Array(width * height);
  const [bx, by, bw, bh] = bbox;
  const x0 = Math.max(0, bx);
  const y0 = Math.max(0, by);
  const x1 = Math.min(width, bx + bw);
  const y1 = Math.min(height, by + bh);
  const inBox = (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;

  const wall = new Uint8Array(width * height);
  for (const [ax, ay, cx, cy] of walls ?? []) {
    drawLine(
      (x, y) => {
        if (x >= 0 && x < width && y >= 0 && y < height) wall[y * width + x] = 1;
      },
      ax,
      ay,
      cx,
      cy,
    );
  }

  const open = (x, y) =>
    inBox(x, y) &&
    !wall[y * width + x] &&
    !mask[y * width + x] &&
    gray[y * width + x] >= threshold;

  const [sx, sy] = seed;
  if (!open(sx, sy)) return mask;
  const stack = [sx, sy];
  mask[sy * width + sx] = 1;
  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    for (const [nx, ny] of [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ]) {
      if (open(nx, ny)) {
        mask[ny * width + nx] = 1;
        stack.push(nx, ny);
      }
    }
  }
  return mask;
}

export function dilate(mask, width, height, bbox) {
  const out = new Uint8Array(mask);
  const [bx, by, bw, bh] = bbox;
  const x0 = Math.max(0, bx);
  const y0 = Math.max(0, by);
  const x1 = Math.min(width, bx + bw);
  const y1 = Math.min(height, by + bh);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      if (!mask[y * width + x]) continue;
      if (x + 1 < x1) out[y * width + x + 1] = 1;
      if (x - 1 >= x0) out[y * width + x - 1] = 1;
      if (y + 1 < y1) out[(y + 1) * width + x] = 1;
      if (y - 1 >= y0) out[(y - 1) * width + x] = 1;
    }
  }
  return out;
}
