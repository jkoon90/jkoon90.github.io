#!/usr/bin/env node
/**
 * ~/.claude/settings.json 에 작업 로그 SessionEnd hook을 추가한다.
 * 이미 있으면 아무것도 바꾸지 않는다. 기존 설정은 .bak으로 백업한다.
 *
 *   node tools/worklog/install.mjs            # 설치
 *   node tools/worklog/install.mjs --remove   # 제거
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const settingsPath =
  process.env.CLAUDE_SETTINGS_PATH || path.join(os.homedir(), ".claude", "settings.json");
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "session-end.mjs");
// hook은 셸 PATH가 다른 환경(데스크톱 앱, nvm 등)에서 실행될 수 있어 절대 경로를 박아 둔다
let claudeBin = "";
try {
  claudeBin = execSync("command -v claude", { encoding: "utf8", shell: "/bin/sh" }).trim();
} catch {
  /* 없으면 실행 시 PATH에서 찾는다 */
}
const command = [
  claudeBin && `WORKLOG_CLAUDE_BIN="${claudeBin}"`,
  `"${process.execPath}"`,
  `"${script}"`,
]
  .filter(Boolean)
  .join(" ");
const hook = { type: "command", command, timeout: 10 };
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
} else if (installed) {
  // 이미 있으면 최신 명령으로 갱신 (경로·옵션 변경 반영)
  for (const g of groups) g.hooks = (g.hooks || []).map((h) => (isOurs(h) ? hook : h));
} else {
  groups.push({ hooks: [hook] });
}

fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
if (fs.existsSync(settingsPath)) fs.copyFileSync(settingsPath, `${settingsPath}.bak`);
fs.writeFileSync(settingsPath, `${JSON.stringify(settings, null, 2)}\n`);
console.log(`${remove ? "제거" : installed ? "갱신" : "설치"} 완료: ${settingsPath}`);
if (!remove) console.log(`hook 명령: ${command}`);
if (!remove) console.log(`로그 위치: ${process.env.WORKLOG_DIR || path.join(os.homedir(), ".worklog")}`);
