#!/usr/bin/env node
/**
 * 디자인 토큰 규칙 검사 (.claude/skills/site-style/SKILL.md).
 * src/ 아래 .ts/.tsx 파일에서 토큰을 우회하는 스타일을 찾아낸다.
 * 예외가 꼭 필요한 줄에는 `style-ok` 주석을 붙인다.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "src");

const PALETTES =
  "slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

const RULES = [
  { name: "hex 색상 직접 사용", re: /#[0-9a-fA-F]{3,8}\b/ },
  { name: "Tailwind 임의값 (예: text-[13px])", re: /\b[a-z-]+-\[[^\]]+\]/ },
  {
    name: "Tailwind 기본 팔레트 (토큰 아님)",
    re: new RegExp(`\\b(?:text|bg|border|ring|outline|fill|stroke|decoration|from|to|via)-(?:${PALETTES})-\\d+`),
  },
  { name: "gray-50 / gray-950 (스케일 밖)", re: /\bgray-(?:50|950)\b/ },
  {
    name: "Tailwind 기본 글자 크기 (text-heading/label/copy 사용)",
    re: /\btext-(?:xs|sm|base|lg|xl|[2-9]xl)\b/,
  },
  { name: "인라인 style 속성", re: /\bstyle=\{\{/ },
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(tsx?|mdx)$/.test(entry.name) ? [full] : [];
  });
}

const problems = [];
for (const file of walk(ROOT)) {
  fs.readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (line.includes("style-ok")) return;
      for (const rule of RULES) {
        if (rule.re.test(line)) {
          problems.push(`${path.relative(process.cwd(), file)}:${i + 1}  ${rule.name}\n    ${line.trim()}`);
        }
      }
    });
}

if (problems.length) {
  console.error(`✖ 디자인 토큰 규칙 위반 ${problems.length}건\n`);
  console.error(problems.join("\n"));
  console.error("\n규칙: .claude/skills/site-style/SKILL.md");
  process.exit(1);
}
console.log("✔ 디자인 토큰 규칙 통과");
