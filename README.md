# jkoon90.github.io

배준경의 포트폴리오와 기술 블로그. Next.js 정적 export로 빌드해 GitHub Pages에 배포합니다.

## 개발

```bash
npm install
npm run dev     # http://localhost:3000 (draft 글도 보임)
npm run build   # out/ 에 정적 사이트 생성 (draft 제외)
```

## 글 쓰기

`content/posts/<slug>.mdx` 파일을 만듭니다. 파일명이 URL이 됩니다(`/blog/<slug>/`).

```mdx
---
title: "글 제목"
description: "목록·검색 결과·RSS에 쓰이는 1–2문장 요약"
date: 2027-01-15
tags: ["TypeScript", "LLM"]
draft: true   # 공개할 때 지우거나 false로
---
```

`content/posts/hello-world.mdx`에 예시가 있습니다.

## 구성

| 경로 | 역할 |
| --- | --- |
| `src/content/portfolio.ts` | 홈 화면의 프로젝트·경력·기술 스택 데이터 |
| `src/lib/site.ts` | 사이트 URL, 이름, 연락처 |
| `src/app/globals.css` | 디자인 토큰 (색·타이포, 라이트/다크) |
| `src/app/blog` | 글 목록·상세 (MDX, rehype-pretty-code) |
| `src/app/rss.xml`, `sitemap.ts`, `robots.ts` | 피드와 검색엔진용 파일 |
| `src/app/llms.txt` | AI 검색·에이전트용 사이트 요약 ([llmstxt.org](https://llmstxt.org)) |

## 스타일

스타일 규칙과 작업 절차는 `.claude/skills/site-style/SKILL.md`에 있습니다.

```bash
npm run check:style   # 토큰 규칙 검사 (hex, 임의값, 기본 팔레트 금지)
npm run screenshot    # 라이트·다크 × 데스크톱·모바일 스크린샷 → .screenshots/
```

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 빌드해 GitHub Pages로 배포합니다.
처음 한 번은 레포 **Settings → Pages → Source**를 **GitHub Actions**로 설정해야 합니다.
