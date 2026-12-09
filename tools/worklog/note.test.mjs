import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { appendNote, normalizeTag, TEMPLATE } from "./note.mjs";

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "worklog-note-"));
const at = (h, m) => new Date(2026, 11, 9, h, m);

test("creates today's file with date header and entry", () => {
  const dir = tmp();
  const { file, line } = appendNote({ dir, tag: "협업/스펙싱크", now: at(18, 30) });
  assert.equal(file, path.join(dir, "2026-12-09.md"));
  const text = fs.readFileSync(file, "utf8");
  assert.equal(text, `# 2026-12-09\n\n## 18:30 · 회고 · 협업/스펙싱크\n\n${TEMPLATE}`);
  assert.match(text.split("\n")[line - 1], /^- \*\*상황:\*\*/);
});

test("appends to an existing log without a second date header", () => {
  const dir = tmp();
  const file = path.join(dir, "2026-12-09.md");
  fs.writeFileSync(file, "# 2026-12-09\n\n## 05:33 · jkoon90/repo\n\n- **한 일:** x"); // 끝 줄바꿈 없음
  const { line } = appendNote({ dir, tag: "협업/비개발자", now: at(9, 5) });
  const text = fs.readFileSync(file, "utf8");
  assert.equal(text.match(/^# /gm).length, 1);
  assert.match(text, /- \*\*한 일:\*\* x\n\n## 09:05 · 회고 · 협업\/비개발자\n\n- \*\*상황:\*\*/);
  assert.match(text.split("\n")[line - 1], /^- \*\*상황:\*\*/);
});

test("rejects empty or multi-line tags", () => {
  assert.throws(() => normalizeTag(""));
  assert.throws(() => normalizeTag("  "));
  assert.throws(() => normalizeTag("a\nb"));
  assert.equal(normalizeTag(" 협업/정책싱크 "), "협업/정책싱크");
});
