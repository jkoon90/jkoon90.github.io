---
name: site-style
description: jkoon90.github.io의 스타일·레이아웃·컴포넌트를 만들거나 고칠 때 사용. 색·타이포·간격·다크 모드·블로그 본문 스타일 변경, 새 페이지나 컴포넌트 추가, "디자인 바꿔줘" 같은 요청에 먼저 읽는다.
---

# site-style

이 사이트의 시각 규칙과 스타일 작업 절차. 목표는 **글이 주인공인 사이트**다.
참고 기준은 세 가지다.

- **구성:** leerob.com — 한 컬럼, 장식 없음, 이름·소개·목록이 전부
- **토큰 구조:** Vercel Geist — 100–1000 단계 스케일, `heading / label / copy` 타이포 명명
- **본문 가독성:** 토스 기술 블로그 — 한국어 장문 기준 17px, 행간 1.8, `keep-all`

## 원칙

1. **토큰만 쓴다.** 색·글자 크기는 `src/app/globals.css`에 정의된 토큰 유틸리티로만 지정한다.
2. **덜어낸다.** 그림자, 그라데이션, 카드, 아이콘, 애니메이션은 기본적으로 쓰지 않는다. 계층은 크기와 회색 단계로 만든다.
3. **라이트·다크를 항상 같이 본다.** 다크 모드는 시스템 설정(`prefers-color-scheme`)을 따른다. 토큰을 쓰면 자동으로 대응된다.
4. **한국어가 기준이다.** 행간은 라틴 문서보다 넉넉하게 잡고, 단어 중간 줄바꿈이 없어야 한다.

## 토큰

### 색 (`text-*`, `bg-*`, `border-*`)

| 토큰 | 용도 |
| --- | --- |
| `background-1` | 페이지 배경 |
| `background-2` | 코드 블록 등 한 단계 들어간 면 |
| `gray-100`–`300` | 배경 (기본 / hover / active) |
| `gray-400`–`600` | 보더 (기본 / hover / active) |
| `gray-700`–`800` | 약한 텍스트 (draft 표시 등), 리스트 마커 |
| `gray-900` | 보조 텍스트: 날짜, 메타 정보, 섹션 제목, 설명 |
| `gray-1000` | 기본 텍스트, 제목 |
| `article` | 블로그 본문 장문 (1000보다 한 단계 부드러움) |
| `accent`, `accent-subtle` | 포커스 링, 코드 하이라이트 줄. **장식용으로 쓰지 않는다** |

값을 바꿀 때는 `:root`(라이트)와 `@media (prefers-color-scheme: dark)` 블록을 **같이** 고친다. 단계 의미(배경 → 보더 → 텍스트)가 뒤집히면 안 된다.

### 타이포

| 유틸리티 | 크기 / 행간 | 용도 |
| --- | --- | --- |
| `text-heading-32` | 32 / 1.3, 600 | 글 제목 (페이지당 1개) |
| `text-heading-24` | 24 / 1.4, 600 | 목록 페이지 제목 |
| `text-heading-20` | 20 / 1.5, 600 | 홈의 이름 |
| `text-heading-16` | 16 / 1.5, 600 | 작은 소제목 |
| `text-copy-16` | 16 / 1.75 | 기본 본문, 목록 항목 제목 |
| `text-copy-14` | 14 / 1.7 | 설명 문장 |
| `text-label-14` | 14 / 1.43 | 한 줄 텍스트: 섹션 제목, 내비게이션, 푸터 |
| `text-label-13` | 13 / 1.4, tabular | 날짜, 메타 정보 |

블로그 본문은 유틸리티 대신 `.article` 클래스가 담당한다 (17px / 1.8, h2 24px, h3 19px).

### 레이아웃

- layout.tsx는 `max-w-wide`(64rem) 바깥 틀만 잡는다. 각 페이지는 `<Column>`(`components/column.tsx`)으로 본문을 감싼다. `max-w-content`(40rem) 한 컬럼 + 푸터.
- 홈만 데스크톱(`lg` 이상)에서 2단이다. 왼쪽은 `<Column align="start">`, 오른쪽은 `max-w-aside`(18rem) 일러스트이고 `lg:sticky`. 모바일·태블릿에서는 일러스트를 숨긴다.
- 블로그 목록·글 페이지에는 일러스트를 넣지 않는다. 읽기에 방해된다.
- 간격은 Tailwind 기본 스케일(4px 단위)만 쓴다. 홈 섹션 사이 `space-y-14`, 섹션 제목과 내용 사이 `mb-3`.
- 반응형 분기는 최소화한다. 한 컬럼이라 대부분 필요 없다.

### 패턴

- **텍스트 링크:** `className="link"` (옅은 밑줄, hover 시 진하게)
- **보조 링크 (뒤로가기, 전체 글):** `text-label-14 text-gray-900 hover:text-gray-1000`
- **목록 한 줄 (제목 ··· 날짜):** `components/post-list.tsx` 재사용
- **홈 섹션:** `components/section.tsx` 재사용
- **새 외부 링크:** `target="_blank" rel="noopener noreferrer"`

### 일러스트 (`components/profile-illustration.tsx`)

- 이미지: `public/images/profile-illustration.webp` (원본 768×1376, 흑백 선화 + 주인공 한 명만 채색). 교체할 때도 WebP로 변환해 300KB 이하로 둔다.
- `next/image`로 넣고 `width`·`height`를 원본 비율대로 지정한다. 한국어 `alt`를 유지한다.
- 테두리는 `border-gray-400`(다크 `gray-600`), 모서리 `rounded-lg`.
- **다크 모드에서 `invert`를 쓰지 않는다.** 인물의 피부·머리색까지 뒤집힌다 (`hue-rotate`로도 복구 안 됨). 원본을 그대로 두고 `dark:brightness-90`으로 눈부심만 줄인다.
- 홈 데스크톱(`lg` 이상)에서만 보인다. 블로그 페이지에는 넣지 않는다.

## 금지 (자동 검사됨)

`npm run check:style`이 다음을 잡아낸다. CI에서도 실패한다.

- hex 색상 직접 사용 (`#6c63ff`)
- 임의값 (`text-[13px]`, `max-w-[600px]`)
- Tailwind 기본 팔레트 (`text-blue-500`, `bg-zinc-900`)와 `gray-50`, `gray-950`
- 기본 글자 크기 (`text-sm`, `text-lg`) → 위 타이포 유틸리티 사용
- 인라인 `style={{}}`

정말 예외가 필요하면 그 줄에 `// style-ok: 이유` 주석을 단다 (예: 브라우저 `themeColor`).
새 토큰이 필요하면 예외를 쓰지 말고 `globals.css`에 토큰을 추가하고 이 문서의 표를 갱신한다.

## 작업 절차

1. **요청을 토큰 단위로 바꾼다.** "좀 더 진하게"는 `gray-900 → gray-1000`, "여백 넓게"는 스케일 한 단계처럼, 기존 토큰 안에서 해결되는지 먼저 본다.
2. **토큰 수정이 필요하면 `globals.css`부터** 고치고, 라이트·다크 둘 다 반영한다. 이 문서의 표도 같이 갱신한다.
3. **컴포넌트를 고친다.** 새 컴포넌트는 `src/components/`에 두고 위 패턴을 재사용한다.
4. **검사한다.**
   ```bash
   npm run lint && npm run check:style && npm run build
   ```
5. **눈으로 확인한다.**
   ```bash
   npm run screenshot            # 홈, 글 목록, 첫 글 × 라이트·다크 × 데스크톱·모바일
   npm run screenshot -- /blog/   # 특정 경로만
   ```
   `.screenshots/`의 이미지를 **모두** 열어 본다. 특히 다음을 확인한다.
   - 다크 모드에서 대비가 무너진 곳이 없는지
   - 모바일(390px)에서 한국어 줄바꿈이 단어 중간에서 끊기지 않는지
   - 날짜·메타 정보 정렬이 어긋나지 않는지
6. **변경 요약에는** 바뀐 토큰과 영향받는 화면을 적는다.
