#!/usr/bin/env node
/**
 * 회고 항목을 오늘 작업 로그에 추가한다.
 *
 * SessionEnd hook(session-end.mjs)은 개인 레포의 Claude Code 세션만 기록한다.
 * 코드 밖에서 생긴 경험(협업, 회의, 의사결정)은 여기로 직접 남긴다.
 * blog-writing 스킬은 이 항목도 세션 항목과 똑같이 글의 근거로 센다.
 *
 * 사용
 *   node tools/worklog/note.mjs <태그>          # 템플릿을 붙이고 파일 경로를 출력
 *   node tools/worklog/note.mjs <태그> --edit   # 붙인 뒤 $VISUAL / $EDITOR 로 연다
 *   npm run note -- 협업/스펙싱크 --edit
 *
 * 태그 예: 협업/정책싱크, 협업/스펙싱크, 협업/비개발자
 *
 * 환경 변수
 *   WORKLOG_DIR  로그 폴더 (기본 ~/.worklog). session-end.mjs 와 같다.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const TEMPLATE = `- **상황:** 무엇이 어긋났나, 어떻게 드러났나 (회사·사람·시스템 이름 없이)
- **원인:** 정보가 없었나, 전제가 달랐나, 결정이 기록되지 않았나
- **한 일:** 그 자리에서 어떻게 수습했고, 이후 무엇을 바꿨나
- **안 통한 것:** 시도했지만 효과가 없던 것
- **배운 점:**
- **글감:**
`;

/** 태그 검증. 제목 한 줄에 들어가야 하고 비어 있으면 안 된다. */
export function normalizeTag(tag) {
  const t = String(tag ?? "").trim();
  if (!t) throw new Error("태그가 필요하다. 예: 협업/스펙싱크");
  if (/[\r\n]/.test(t)) throw new Error("태그는 한 줄이어야 한다");
  return t;
}

/** 로컬 시간 기준 날짜(YYYY-MM-DD)와 시각(HH:MM). session-end.mjs 와 같은 방식. */
export function stamp(now) {
  return { day: now.toLocaleDateString("sv-SE"), time: now.toTimeString().slice(0, 5) };
}

/**
 * 오늘 로그 파일에 회고 항목을 덧붙인다.
 * @returns {{ file: string, line: number }} 파일 경로와 첫 템플릿 줄 번호(1부터)
 */
export function appendNote({ dir, tag, now = new Date() }) {
  const t = normalizeTag(tag);
  const { day, time } = stamp(now);
  const file = path.join(dir, `${day}.md`);
  const exists = fs.existsSync(file);
  const before = exists ? fs.readFileSync(file, "utf8") : "";
  const header = exists ? "" : `# ${day}\n`;
  const sep = before && !before.endsWith("\n") ? "\n" : "";
  const heading = `## ${time} · 회고 · ${t}`;
  const entry = `${sep}${header}\n${heading}\n\n${TEMPLATE}`;

  fs.mkdirSync(dir, { recursive: true });
  fs.appendFileSync(file, entry);

  const linesBefore = (before + sep + header).split("\n").length - 1;
  // 빈 줄, 제목, 빈 줄 다음이 템플릿 첫 줄
  return { file, line: linesBefore + 4 };
}

function main(argv) {
  const args = argv.filter((a) => a !== "--edit" && a !== "-e");
  const edit = args.length !== argv.length;
  if (args.length !== 1 || args[0] === "-h" || args[0] === "--help") {
    console.log("사용: node tools/worklog/note.mjs <태그> [--edit]\n태그 예: 협업/정책싱크, 협업/스펙싱크, 협업/비개발자");
    return args[0] === "-h" || args[0] === "--help" ? 0 : 1;
  }

  const dir = process.env.WORKLOG_DIR || path.join(os.homedir(), ".worklog");
  let result;
  try {
    result = appendNote({ dir, tag: args[0] });
  } catch (e) {
    console.error(e.message);
    return 1;
  }
  console.log(`${result.file}:${result.line}`);

  if (edit) {
    const editor = process.env.VISUAL || process.env.EDITOR;
    if (!editor) {
      console.error("$VISUAL 또는 $EDITOR 가 없어 열지 않았다. 위 경로를 직접 열어 채운다.");
      return 0;
    }
    // EDITOR 에 "code -w" 처럼 인자가 들어 있을 수 있어 셸로 실행한다
    spawnSync(`${editor} "${result.file}"`, { stdio: "inherit", shell: true });
  }
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  process.exitCode = main(process.argv.slice(2));
}
