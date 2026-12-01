import { getAllPosts } from "@/lib/posts";
import { projects } from "@/content/portfolio";
import { absoluteUrl, site } from "@/lib/site";

export const dynamic = "force-static";

/** https://llmstxt.org — AI 검색·에이전트가 사이트를 빠르게 이해하도록 돕는 요약 */
export function GET() {
  const posts = getAllPosts();

  const body = `# ${site.name} (${site.nameEn})

> ${site.description}

현재 CryptoQuant에서 프론트엔드 엔지니어로 일하고 있다. 주요 관심사는 LLM 스트리밍 UI, MCP·에이전트 툴링, AI 네이티브 개발 워크플로우, 프로덕션 프론트엔드(TypeScript, Next.js)다.

## Projects

${projects
  .map((p) => `- ${p.href ? `[${p.title}](${p.href})` : p.title}: ${p.description}`)
  .join("\n")}

## Blog

${
  posts.length
    ? posts
        .map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}/`)}): ${p.description}`)
        .join("\n")
    : "- 아직 공개된 글이 없다."
}

## Links

- [Portfolio](${site.url})
- [GitHub](${site.github})
- [RSS](${absoluteUrl("/rss.xml")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
