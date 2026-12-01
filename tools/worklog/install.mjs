#!/usr/bin/env node
/**
 * ~/.claude/settings.json 에 작업 로그 SessionEnd hook을 추가한다.
 * 이미 있으면 아무것도 바꾸지 않는다. 기존 설정은 .bak으로 백업한다.
 *
 *   node tools/worklog/install.mjs            # 설치
 *   node tools/worklog/install.mjs --remove   # 제거
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const settingsPath =
  process.env.CLAUDE_SETTINGS_PATH || path.join(os.homedir(), ".claude", "settings.json");
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "session-end.mjs");
const command = `node "${script}"`;
const remove = process.argv.includes("--remove");

const settings = fs.existsSync(settingsPath)
  ? JSON.parse(fs.readFileSync(settingsPath, "utf8"))
  : {};

settings.hooks ??= {};
const groups = (settings.hooks.SessionEnd ??= []);
const isOurs = (h) => h?.type === "command" && h.command?.includes("worklog/session-end.mjs");
const installed = groups.some((g) => g.hooks?.some(isOurs));

if (remove) {
  if (!installed) {
    console.log("설치돼 있지 않습니다.");
    process.exit(0);
  }
  for (const g of groups) g.hooks = (g.hooks || []).filter((h) => !isOurs(h));
  settings.hooks.SessionEnd = groups.filter((g) => g.hooks?.length);
  if (!settings.hooks.SessionEnd.length) delete settings.hooks.SessionEnd;
} else {
  if (installed) {
    console.log("이미 설치돼 있습니다.");
    process.exit(0);
  }
  groups.push({ hooks: [{ type: "command", command }] });
}

fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
if (fs.existsSync(settingsPath)) fs.copyFileSync(settingsPath, `${settingsPath}.bak`);
fs.writeFileSync(settingsPath, `${JSON.stringify(settings, null, 2)}\n`);
console.log(`${remove ? "제거" : "설치"} 완료: ${settingsPath}`);
if (!remove) console.log(`로그 위치: ${process.env.WORKLOG_DIR || path.join(os.homedir(), ".worklog")}`);
