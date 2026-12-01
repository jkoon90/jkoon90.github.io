# jkoon90.github.io

배준경의 포트폴리오와 기술 블로그. Next.js 16 App Router, 정적 export, GitHub Pages 배포.

- 스타일·레이아웃·컴포넌트 작업 전에는 반드시 `site-style` 스킬(`.claude/skills/site-style/SKILL.md`)을 읽고 따른다.
- 블로그 글을 쓰거나 검토할 때는 `blog-writing` 스킬(`.claude/skills/blog-writing/SKILL.md`)을 따른다. 글은 작업 로그(`~/.worklog`)에서 나온다.
- 글은 `content/posts/*.mdx`. 형식은 `content/posts/hello-world.mdx` 참고.
- 홈 화면 데이터는 `src/content/portfolio.ts`, 사이트 정보는 `src/lib/site.ts`.
- 작업 로그 hook은 `tools/worklog/` (설치: `node tools/worklog/install.mjs`).
- 커밋 전: `npm run lint && npm run check:style && npm run build`
