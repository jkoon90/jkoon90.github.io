#!/usr/bin/env node
/**
 * Claude Code SessionEnd hook — 작업 세션을 요약해 개인 작업 로그에 남긴다.
 *
 * 흐름
 *   1. hook으로 실행: stdin의 세션 정보를 읽고, 기록 대상인지 빠르게 판단한 뒤
 *      요약 작업을 백그라운드 프로세스로 넘기고 즉시 종료한다 (세션 종료를 막지 않음).
 *   2. 백그라운드(--worker): 트랜스크립트에서 대화 텍스트만 추려 `claude -p`로 요약하고
 *      WORKLOG_DIR/YYYY-MM-DD.md 에 추가한다.
 *
 * 기록 대상: git remote의 owner가 WORKLOG_OWNERS(기본 jkoon90)에 있는 레포만.
 *            회사 레포 등 다른 곳에서의 세션은 아무것도 읽거나 쓰지 않는다.
 *
 * 환경 변수
 *   WORKLOG_DIR      로그 폴더 (기본 ~/.worklog). 공개 레포 밖에 둔다.
 *   WORKLOG_OWNERS   기록할 GitHub owner, 쉼표 구분 (기본 jkoon90)
 *   WORKLOG_MODEL    요약 모델 (기본 sonnet)
 *   WORKLOG_MIN_TURNS 이보다 사용자 메시지가 적은 세션은 건너뜀 (기본 3)
 *   WORKLOG_CLAUDE_BIN claude 실행 파일 (기본 claude, 테스트용)
 *   WORKLOG_TIMEOUT_MS 요약 제한 시간, 넘으면 종료 (기본 180000)
 *   WORKLOG_DISABLE=1  기록 끄기
 *
 * 멈춤 방지
 *   - hook: stdin이 3초 안에 닫히지 않으면 포기하고 종료. settings의 timeout(10초)도 함께 건다.
 *   - worker: claude -p 가 WORKLOG_TIMEOUT_MS 안에 끝나지 않으면 종료시키고 .hook.log에 남긴다.
 *   - claude 실행 파일을 못 찾는 등 실행 오류도 .hook.log에만 남기고 조용히 끝낸다.
 */
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const env = process.env;
const LOG_DIR = env.WORKLOG_DIR || path.join(os.homedir(), ".worklog");
const OWNERS = (env.WORKLOG_OWNERS || "jkoon90").split(",").map((s) => s.trim().toLowerCase());
const MODEL = env.WORKLOG_MODEL || "sonnet";
const MIN_TURNS = Number(env.WORKLOG_MIN_TURNS || 3);
const CLAUDE_BIN = env.WORKLOG_CLAUDE_BIN || "claude";
const TIMEOUT_MS = Number(env.WORKLOG_TIMEOUT_MS || 180_000);
const STDIN_TIMEOUT_MS = 3_000;
const MAX_CHARS = 60_000;

function debug(msg) {
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.appendFileSync(path.join(LOG_DIR, ".hook.log"), `${new Date().toISOString()} ${msg}\n`);
  } catch {
    /* 기록 실패가 세션에 영향을 주면 안 된다 */
  }
}

/** git remote URL에서 owner/repo 추출. 기록 대상이 아니면 null. */
function personalRepo(cwd) {
  try {
    const url = execFileSync("git", ["-C", cwd, "remote", "get-url", "origin"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const m = url.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?$/i);
    if (!m) return null;
    return OWNERS.includes(m[1].toLowerCase()) ? `${m[1]}/${m[2]}` : null;
  } catch {
    return null;
  }
}

/** JSONL 트랜스크립트에서 사용자·어시스턴트의 텍스트만 추린다 (도구 입출력 제외). */
function extractDialogue(transcriptPath) {
  const lines = fs.readFileSync(transcriptPath, "utf8").split("\n").filter(Boolean);
  const turns = [];
  let userTurns = 0;
  for (const line of lines) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    const role = entry.type;
    if (role !== "user" && role !== "assistant") continue;
    const content = entry.message?.content;
    const text =
      typeof content === "string"
        ? content
        : Array.isArray(content)
          ? content.filter((b) => b?.type === "text").map((b) => b.text).join("\n")
          : "";
    if (!text.trim() || text.startsWith("<")) continue; // 시스템 주입 메시지 제외
    if (role === "user") userTurns++;
    turns.push(`[${role === "user" ? "사용자" : "Claude"}] ${text.trim()}`);
  }
  let dialogue = turns.join("\n\n");
  if (dialogue.length > MAX_CHARS) {
    // 앞(맥락)과 뒤(결론)를 남기고 가운데를 줄인다
    dialogue = `${dialogue.slice(0, MAX_CHARS / 2)}\n\n…(중략)…\n\n${dialogue.slice(-MAX_CHARS / 2)}`;
  }
  return { dialogue, userTurns };
}

const PROMPT = `다음은 개발자 배준경이 Claude Code로 진행한 작업 세션의 대화다.
이 세션을 개인 작업 로그 항목 하나로 요약하라.

규칙
- 한국어, 한다체, 간결하게. 마크다운 목록만 사용하고 제목은 쓰지 않는다.
- 아래 네 항목을 이 순서로 쓴다. 해당 내용이 없는 항목은 생략한다.
  - **한 일:** 1–3개
  - **이유:** 왜 했는지 한 줄
  - **배운 점:** 막혔던 문제와 해결, 의외였던 점 (글감이 되는 부분이므로 구체적으로)
  - **글감:** 블로그 글로 쓸 만한 주제가 있으면 한 줄
- 비밀번호, 토큰, API 키, 이메일, 개인 정보, 회사 내부 정보는 절대 쓰지 않는다.
- 사소한 질문, 잡담, 실패로 끝나 남길 게 없는 세션이면 다른 말 없이 SKIP 한 단어만 출력한다.

대화:
`;

function runWorker(payloadPath) {
  // 최후의 안전장치: 무슨 일이 있어도 제한 시간 + 10초 뒤에는 worker가 끝난다
  setTimeout(() => {
    debug("worker: hard exit");
    process.exit(0);
  }, TIMEOUT_MS + 10_000).unref();

  const payload = JSON.parse(fs.readFileSync(payloadPath, "utf8"));
  fs.rmSync(payloadPath, { force: true });

  const child = spawn(
    CLAUDE_BIN,
    ["-p", "--model", MODEL, "--tools", "", "--no-session-persistence", "--setting-sources", "local"],
    {
      cwd: os.tmpdir(), // 프로젝트 설정·hook을 읽지 않도록
      env: { ...env, WORKLOG_CHILD: "1" },
      stdio: ["pipe", "pipe", "pipe"],
      detached: true, // 자식의 자식까지 한 프로세스 그룹으로 묶어 한 번에 종료하기 위해
    },
  );
  // 프로세스 그룹 전체 종료 (claude가 띄운 하위 프로세스까지)
  const killTree = () => {
    try {
      process.kill(-child.pid, "SIGKILL");
    } catch {
      /* 이미 종료됨 */
    }
  };

  let out = "";
  let err = "";
  let done = false;
  const finish = (msg) => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    if (msg) debug(msg);
  };

  const timer = setTimeout(() => {
    finish(`summarize timed out after ${TIMEOUT_MS}ms: ${payload.repo} ${payload.sessionId}`);
    killTree();
    process.exit(0);
  }, TIMEOUT_MS);

  child.on("error", (e) => {
    finish(`summarize spawn error: ${e.message} (WORKLOG_CLAUDE_BIN=${CLAUDE_BIN})`);
    process.exit(0);
  });
  child.stdout.on("data", (d) => (out += d));
  child.stderr.on("data", (d) => (err += d));
  child.stdin.on("error", () => {}); // 자식이 먼저 죽어도 EPIPE로 죽지 않게
  child.stdin.end(PROMPT + payload.dialogue);

  // close가 아니라 exit을 기준으로 한다: 하위 프로세스가 파이프를 쥐고 있어도 기다리지 않는다
  child.on("exit", (code) => {
    if (done) return;
    // 출력이 버퍼에 남아 있을 수 있어 아주 잠깐 기다린 뒤 정리
    setTimeout(() => {
      killTree();
      const summary = out.trim();
      if (code !== 0) {
        finish(`summarize failed (${code}): ${err.slice(0, 300)}`);
        process.exit(0);
      }
      if (!summary || summary === "SKIP") {
        finish(`skip ${payload.repo} ${payload.sessionId}`);
        process.exit(0);
      }

      const now = new Date();
      const day = now.toLocaleDateString("sv-SE"); // YYYY-MM-DD (로컬 시간)
      const time = now.toTimeString().slice(0, 5);
      const file = path.join(LOG_DIR, `${day}.md`);
      const header = fs.existsSync(file) ? "" : `# ${day}\n`;
      const entry = `${header}\n## ${time} · ${payload.repo}\n<!-- session: ${payload.sessionId} -->\n\n${summary}\n`;
      fs.mkdirSync(LOG_DIR, { recursive: true });
      fs.appendFileSync(file, entry);
      finish(`logged ${payload.repo} → ${file}`);
      process.exit(0);
    }, 200);
  });
}

function runHook() {
  if (env.WORKLOG_CHILD || env.WORKLOG_DISABLE === "1") return;

  let input = "";
  const giveUp = setTimeout(() => {
    debug("hook: stdin not closed, giving up");
    process.exit(0);
  }, STDIN_TIMEOUT_MS);
  process.stdin.on("data", (d) => (input += d));
  process.stdin.on("end", () => {
    clearTimeout(giveUp);
    try {
      const { session_id: sessionId, transcript_path: transcriptPath, cwd } = JSON.parse(input || "{}");
      if (!transcriptPath || !fs.existsSync(transcriptPath)) return;

      const repo = personalRepo(cwd || process.cwd());
      if (!repo) return; // 개인 레포가 아니면 아무것도 하지 않는다

      const { dialogue, userTurns } = extractDialogue(transcriptPath);
      if (userTurns < MIN_TURNS) return debug(`skip short session ${repo} (${userTurns} turns)`);

      fs.mkdirSync(LOG_DIR, { recursive: true });
      const payloadPath = path.join(LOG_DIR, `.pending-${sessionId || Date.now()}.json`);
      fs.writeFileSync(payloadPath, JSON.stringify({ sessionId, repo, dialogue }));

      const worker = spawn(process.execPath, [fileURLToPath(import.meta.url), "--worker", payloadPath], {
        detached: true,
        stdio: "ignore",
        env: { ...env },
      });
      worker.unref();
    } catch (e) {
      debug(`hook error: ${e.message}`);
    }
  });
}

if (process.argv[2] === "--worker") runWorker(process.argv[3]);
else runHook();
