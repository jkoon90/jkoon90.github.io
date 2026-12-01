# Crowd Intro Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 홈 오른쪽 군중 일러스트에서 캐릭터 hover 시 실제 채색, click 시 하단 대화창으로 자기소개를 보여 준다.

**Architecture:** 개발 타임 Node 스크립트가 원본 선화에 flood fill로 캐릭터별 채색 스프라이트(WebP)를 만든다. 홈 패널에서 원본 이미지 위에 `viewBox="0 0 768 1376"` + `slice` SVG 오버레이를 겹쳐, 원본 픽셀 좌표 그대로 스프라이트와 클릭 영역을 배치한다. 클라이언트 컴포넌트가 hover/active 상태와 대화창(셔플 백 + 타자 효과)을 관리한다.

**Tech Stack:** Next.js 16 (App Router, static export), React 19, Tailwind 4 토큰, sharp(devDependency), `node --test` (Node 22.22, 타입 스트리핑 내장).

**Spec:** `docs/superpowers/specs/2026-12-01-crowd-intro-design.md`

## Global Constraints

- 스타일은 `.claude/skills/site-style/SKILL.md`를 따른다. `src/`에 hex·임의값(`text-[..]`)·기본 팔레트·기본 글자 크기·인라인 `style={{}}` 금지 (`npm run check:style`).
- 커밋 전: `npm run lint && npm run check:style && npm run build`.
- 일러스트는 `lg` 이상에서만 보인다. 블로그 페이지에는 넣지 않는다.
- 다크 모드에서 `invert` 금지. 이미지+스프라이트 래퍼에 `dark:brightness-90`.
- 상호작용 캐릭터 10–12명, bbox 전체가 원본 x 192–576, y 344–1032 (25–75%) 안.
- 모션(채색 페이드 150ms, 타자 효과 약 30ms/글자)은 `prefers-reduced-motion: reduce`에서 끈다.
- 대화창: `bg-background-1 border-2 border-gray-1000`, 그림자 없음, 본문 `text-copy-16 text-gray-1000`, 이름표 `text-label-14 text-gray-900`, `aria-live="polite"`.
- 이름표: 군중은 기묘한 이야기 이름(일레븐, 마이크, 더스틴, 루카스, 윌, 맥스, 스티브, 낸시, 조너선, 로빈, 에디, 호퍼 중 앞에서부터), 주인공은 "배준경".
- 문구는 스펙 "소개 문구" 표의 "대화창 문구" 열과 환영 인사를 글자 그대로 쓴다.

## Review Focus

- 대화창이 열린 상태에서 다른 캐릭터 클릭 → 이전 캐릭터 채색이 꺼지고 새 캐릭터·새 문구로 교체, 타자 효과는 처음부터 다시. (Task 4 Step 1 `dialog-state` 테스트)
- 타자 효과 진행 중 대화창 클릭 → 남은 글자 즉시 전부 표시, 닫히지 않음. (Task 4 Step 1)
- 주인공 연속 클릭 → 셔플 백을 소모하지 않는다(환영 인사는 백과 무관). (Task 4 Step 7 수동 확인: 주인공 클릭 후 군중 7명 클릭 시 7개 문구 모두 등장)
- 셔플 백이 한 바퀴 끝나고 다시 섞일 때, 직전 문구가 새 바퀴 첫 문구로 오지 않는다. (Task 3 Step 1)
- 패널 비율이 바뀌어도(1024×1366 세로, 2560×1080 초광폭) 클릭 영역·스프라이트가 그림과 맞는다. (Task 5 Step 2 수동 확인)

---

### Task 1: flood fill 채색 엔진과 CLI

**Files:**
- Create: `scripts/crowd/fill.mjs`, `scripts/crowd/fill.test.mjs`, `scripts/crowd/colorize.mjs`
- Modify: `package.json` (devDependency `sharp`, scripts `crowd:colorize`, `test`), `.gitignore` (`/scratch/`)

**Interfaces:**
- Produces:
  - `floodFill(gray: Uint8Array, width: number, height: number, seed: [number, number], bbox: [x, y, w, h], threshold: number, walls: Array<[x1,y1,x2,y2]>): Uint8Array` — 원본 크기 마스크(1=채움). `gray`는 밝기 채널.
  - `dilate(mask: Uint8Array, width: number, height: number, bbox): Uint8Array` — bbox 안에서 4방향 1px 팽창.
  - CLI `node scripts/crowd/colorize.mjs [--only c01]` — `scripts/crowd/characters.json`을 읽어 `public/images/crowd/<id>.webp`(bbox 크기, 알파) 생성 + `scratch/crowd-preview.png`(전 캐릭터 동시 채색, multiply 합성) 생성.
  - `characters.json` 스키마: `{ "threshold": 200, "palette": { [name]: "#hex" }, "characters": [{ "id", "name", "bbox": [x,y,w,h], "hit": { "cx","cy","rx","ry" }, "fills": [{ "seed": [x,y], "color": paletteKey }], "walls"?: [[x1,y1,x2,y2]] }], "protagonist": { "hit": {...} } }`

- [ ] **Step 1: 실패하는 테스트 작성** (`scripts/crowd/fill.test.mjs`, `node:test`)
  - `fills enclosed region only`: 10×10 흰 이미지에 2..7 정사각형 테두리(밝기 0), 시드 [4,4], bbox 전체 → 마스크 합 = 16 (3..6 내부), [0,0] = 0.
  - `never leaves bbox`: 전부 흰 10×10, 시드 [1,1], bbox [0,0,3,3] → 마스크 합 = 9.
  - `walls block leaks`: 테두리 한 칸 끊긴 정사각형 + 그 틈을 잇는 wall → 외부 [0,0] = 0.
  - `seed on dark pixel fills nothing`: 시드가 선 위 → 합 = 0.
  - `dilate grows by one px inside bbox`: 단일 픽셀 → 합 = 5, bbox 경계에서 잘림.
- [ ] **Step 2:** `node --test scripts/crowd/` → FAIL (모듈 없음)
- [ ] **Step 3:** `fill.mjs` 구현. 반복문 기반 스택(재귀 금지, 큰 영역 스택 오버플로). walls는 Bresenham으로 임시 "어두운 픽셀" 처리.
- [ ] **Step 4:** `node --test scripts/crowd/` → PASS
- [ ] **Step 5:** `npm i -D sharp`, `package.json` scripts에 `"crowd:colorize": "node scripts/crowd/colorize.mjs"`, `"test": "node --test \"scripts/**/*.test.mjs\" \"src/**/*.test.ts\""` 추가. `colorize.mjs` 구현: sharp로 원본 → `raw()` RGBA, 밝기 계산 → 캐릭터별 fills마다 `floodFill` → `dilate` → bbox 크롭 RGBA(채움 픽셀 = 팔레트 색, 알파 255; 나머지 알파 0) → `.webp({ quality: 90, alphaQuality: 100 })`. 미리보기는 원본 × 색 multiply.
- [ ] **Step 6:** 임시 `characters.json`(주인공 옆 캐릭터 1명, 대충 잡은 시드)으로 `npm run crowd:colorize` 실행 → 파일 생성 확인, `scratch/crowd-preview.png`를 열어 채색이 선 안에 있는지 확인.
- [ ] **Step 7: Commit** — `feat: 군중 캐릭터 flood fill 채색 스크립트`

### Task 2: 캐릭터 선정·좌표·채색 데이터

수작업 반복 태스크. 테스트 대신 미리보기 이미지가 검증 수단.

**Files:**
- Modify: `scripts/crowd/characters.json`
- Create: `public/images/crowd/c01.webp` … `c12.webp`

**Interfaces:**
- Consumes: Task 1 CLI, 스키마.
- Produces: 확정된 `characters.json` (10–12명 + `protagonist.hit`), 스프라이트. 이후 태스크는 `characters.json`을 import 한다.

- [ ] **Step 1:** 원본을 100px 격자 오버레이와 함께 크롭해 보며(sharp로 `scratch/`에 출력) 안전 영역(x 192–576, y 344–1032)에서 bbox가 통째로 들어가는 캐릭터 10–12명 선정. 주인공(대략 x 470–600, y 600–840) 제외, 영역 안에 고르게.
- [ ] **Step 2:** 팔레트 정의: 피부 3(주인공 피부색을 원본에서 샘플링해 기준으로), 머리 3–4(갈색·밤색·적갈색·회색; 원래 검은 머리는 칠하지 않음), 옷 6–8(채도 낮은 색). 옷 색은 이웃끼리 겹치지 않게.
- [ ] **Step 3:** 캐릭터마다 bbox·hit 타원·fills(얼굴, 목/손 등 피부 조각, 머리, 옷 조각들) 입력, 이름은 외모에 맞게 기묘한 이야기 이름 배정. `protagonist.hit` 입력.
- [ ] **Step 4:** `npm run crowd:colorize` → `scratch/crowd-preview.png`를 원본 크기와 2배 크롭으로 확인. 샌 곳은 시드 이동 → walls → threshold 순으로 고침. 빈 곳(안 칠해진 옷 조각) 시드 추가. 모두 깨끗할 때까지 반복.
- [ ] **Step 5:** 스프라이트 총 용량 확인 (`du -ch public/images/crowd/*.webp`), 합계 150KB 이하 목표.
- [ ] **Step 6: Commit** — `feat: 군중 캐릭터 12명 채색 데이터와 스프라이트`

### Task 3: 소개 문구와 셔플 백

**Files:**
- Create: `src/content/crowd.ts`, `src/lib/shuffle-bag.ts`, `src/lib/shuffle-bag.test.ts`
- Modify: `tsconfig.json` (`"allowImportingTsExtensions": true` — 테스트가 `./shuffle-bag.ts`를 import)

**Interfaces:**
- Produces:
  - `crowd.ts`: `export const crowdLines: readonly string[]` (스펙 표 "대화창 문구" 7개, 순서 그대로), `export const welcome = { name: "배준경", text: "안녕하세요, 배준경입니다! 찾아 주셔서 반가워요. 주변 사람들을 눌러 보면 저에 대해 한마디씩 해 줄 거예요." }`, `export const hint = "사람들을 눌러 보세요"`.
  - `shuffle-bag.ts`: `createShuffleBag<T>(items: readonly T[], random?: () => number): { next(): T }`.

- [ ] **Step 1: 실패하는 테스트** (`node:test`)
  - `yields every item once per round`: 7개, `next()` 7번 → 집합 크기 7.
  - `no immediate repeat across rounds`: 시드 고정 random으로 1000번 호출 → 연속 두 값이 같은 경우 0.
  - `single item`: `[a]` → 계속 `a` (무한루프 없음).
- [ ] **Step 2:** `node --test src/lib/` → FAIL
- [ ] **Step 3:** Fisher–Yates로 구현. 새 바퀴 첫 값이 직전 값과 같으면 첫 값과 마지막 값을 swap (길이 ≥ 2).
- [ ] **Step 4:** `node --test src/lib/` → PASS, `npx tsc --noEmit` 통과.
- [ ] **Step 5:** `crowd.ts` 작성 (문구는 스펙에서 복사).
- [ ] **Step 6: Commit** — `feat: 군중 소개 문구와 셔플 백`

### Task 4: 오버레이와 대화창 컴포넌트

**Files:**
- Create: `src/lib/dialog-state.ts`, `src/lib/dialog-state.test.ts`, `src/components/crowd-overlay.tsx`, `src/components/crowd-dialog.tsx`
- Modify: `src/components/profile-illustration.tsx`, `src/app/page.tsx` (aside 내용)

**Interfaces:**
- Consumes: `characters.json`(JSON import), `crowdLines`, `welcome`, `hint`, `createShuffleBag`.
- Produces:
  - `dialog-state.ts` (순수 리듀서): `type DialogState = { activeId: string | null; speaker: string | null; text: string | null; shown: number }`; `type DialogAction = { type: "open"; id: string; speaker: string; text: string } | { type: "tick" } | { type: "skip" } | { type: "close" }`; `dialogReducer(state, action): DialogState`. `shown`은 표시된 글자 수.
  - `<CrowdDialog speaker text shown onAdvance onClose />` — 표시 전용.
  - `<CrowdOverlay />` — 클라이언트 컴포넌트, 상태 소유.

- [ ] **Step 1: 실패하는 테스트** (`dialog-state.test.ts`)
  - `open resets shown to 0` (이미 열린 상태에서 다른 id로 open해도 0).
  - `tick increments until text length, then stops`.
  - `skip sets shown to text length and keeps it open`.
  - `close clears activeId and text`.
- [ ] **Step 2:** `node --test src/lib/` → FAIL
- [ ] **Step 3:** 리듀서 구현 → PASS.
- [ ] **Step 4:** `profile-illustration.tsx`: 서버 컴포넌트 유지. `relative h-full w-full dark:brightness-90` 래퍼 안에 기존 `<Image>`(자체 `dark:brightness-90` 제거) + `<CrowdOverlay />`.
- [ ] **Step 5:** `crowd-overlay.tsx` (`"use client"`): `<svg viewBox="0 0 768 1376" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">`. 캐릭터마다 `<image href x y width height className="mix-blend-multiply opacity-0 transition-opacity duration-150 motion-reduce:transition-none">`(hovered 또는 active면 `opacity-100`, `pointer-events-none`) + `<ellipse role="button" tabIndex={0} aria-label={name} className="cursor-pointer fill-transparent">`. 주인공 ellipse도 같은 방식이되 스프라이트 없음; 대신 hover/active 시 주인공 bbox 영역에 원본 이미지를 `brightness-110`으로 한 번 더 그린 `<image>`를 겹쳐 살짝 밝아지게(스펙 "별도 표시"). 이벤트: pointerenter/leave → hovered, focus/blur → hovered, click·Enter·Space → `open`(군중은 셔플 백 `next()`, 주인공은 `welcome`; 백은 `useRef`로 마운트당 1개). `Esc` keydown(document) → `close`. SVG 빈 곳(배경 `<rect fill-transparent>` 맨 뒤) 클릭 → `close`. 타자 효과: `shown < text.length`이면 30ms `setTimeout`으로 `tick`; `matchMedia("(prefers-reduced-motion: reduce)")`이면 open 직후 `skip`.
- [ ] **Step 6:** `crowd-dialog.tsx`: `absolute inset-x-6 bottom-6` 박스, 이름표 줄(이름 + 닫기 버튼 `aria-label="닫기"`), 본문 `text.slice(0, shown)`, 타자 완료 시 `▼` 표시. 박스 클릭 = `onAdvance`(진행 중이면 skip, 아니면 무시). `aria-live="polite"`는 항상 렌더되는 래퍼에. 대화창이 없을 때 같은 위치에 `hint`(`text-label-13 text-gray-900`)를 보여 주되, 첫 open 이후로는 숨김.
- [ ] **Step 7:** `npm run dev`로 1440×900에서 hover·click·Esc·Tab/Enter 확인. 주인공 클릭 → 군중 7명 연속 클릭 시 문구 7개가 모두 한 번씩 나오는지 확인.
- [ ] **Step 8:** `npm run lint && npm run check:style && npm run build && npm test` 통과.
- [ ] **Step 9: Commit** — `feat: 군중 일러스트 hover 채색과 대화창`

### Task 5: 문서와 다중 화면 검증

**Files:**
- Modify: `.claude/skills/site-style/SKILL.md` ("일러스트" 절)

- [ ] **Step 1:** SKILL.md 일러스트 절에 추가: 상호작용 오버레이 구조(SVG viewBox 원본 좌표), 스프라이트 생성 `npm run crowd:colorize`와 `scripts/crowd/characters.json`, "이미지를 교체하면 characters.json을 다시 잡아야 한다", 이 컴포넌트에 한한 모션 예외와 reduced-motion 규칙, 다크 모드 brightness는 래퍼에.
- [ ] **Step 2:** 헤드리스 Chrome(`scripts/screenshot.sh`와 같은 방식)으로 홈을 1024×768, 1024×1366, 1440×900, 1920×1080, 2560×1080 × 라이트·다크 캡처. 미리 hover 상태를 보려면 DevTools MCP로 캐릭터 2–3명 hover/click 후 스크린샷. 각 화면에서 스프라이트가 선과 정확히 겹치고 클릭 영역이 캐릭터 위에 있는지 확인.
- [ ] **Step 3:** `npm run screenshot` → `.screenshots/` 전부 열어 모바일에서 일러스트가 여전히 숨겨지고 본문 영향 없음 확인.
- [ ] **Step 4: Commit** — `docs: site-style에 군중 오버레이 규칙 추가`
