import Link from "next/link";
import { Column } from "@/components/column";
import { ProfileIllustration } from "@/components/profile-illustration";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { projects, work } from "@/content/portfolio";
import { getAllPosts } from "@/lib/posts";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <>
      <div className="lg:w-3/5 lg:pr-12">
        <Column>
          <main className="space-y-14">
            <section>
              <h1 className="text-heading-20 text-gray-1000">배준경</h1>
              <p className="text-label-14 text-gray-900">Frontend Engineer</p>
              <div className="mt-6 space-y-4 text-copy-16 text-gray-1000">
                <p>
                  LLM 출력과 프로덕션 UI가 만나는 지점에서 일하는 프론트엔드
                  엔지니어입니다. 지금은{" "}
                  <a
                    href="https://cryptoquant.com"
                    className="link"
                    {...external}
                  >
                    CryptoQuant
                  </a>
                  에서 LLM 스트리밍 UI, 데이터를 AI 에이전트에 연결하는{" "}
                  <a
                    href="https://github.com/CryptoQuantOfficial/cryptoquant-mcp"
                    className="link"
                    {...external}
                  >
                    MCP 서버
                  </a>
                  , 팀 전체가 쓰는 AI 네이티브 개발 워크플로우를 만들고
                  있습니다.
                </p>
                <p>주로 TypeScript와 Next.js로 일합니다.</p>
              </div>
            </section>

            <Section title="Writing">
              {posts.length > 0 ? (
                <>
                  <PostList posts={posts} />
                  <Link
                    href="/blog/"
                    className="mt-3 inline-block text-label-14 text-gray-900 hover:text-gray-1000"
                  >
                    전체 글 →
                  </Link>
                </>
              ) : (
                <p className="text-copy-16 text-gray-900">
                  첫 글을 준비하고 있어요.
                </p>
              )}
            </Section>

            <Section title="Projects">
              <ul className="space-y-4">
                {projects.map((project) => (
                  <li key={project.id}>
                    <p className="text-copy-16 text-gray-1000">
                      {project.href ? (
                        <a href={project.href} className="link" {...external}>
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </p>
                    <p className="text-copy-14 text-gray-900">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Work">
              <ul className="space-y-6">
                {work.map((item) => (
                  <li key={item.id}>
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="text-copy-16 text-gray-1000">
                        {item.companyUrl ? (
                          <a
                            href={item.companyUrl}
                            className="link"
                            {...external}
                          >
                            {item.company}
                          </a>
                        ) : (
                          item.company
                        )}
                        <span className="hidden text-gray-900 sm:inline"> · </span>
                        <span className="block text-copy-14 text-gray-900 sm:inline sm:text-copy-16">
                          {item.role}
                        </span>
                      </span>
                      <span className="shrink-0 text-label-13 text-gray-900">
                        {item.period}
                      </span>
                    </div>
                    {item.highlights && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-copy-14 text-gray-900 marker:text-gray-700">
                        {item.highlights.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          </main>
        </Column>
      </div>
      <aside className="fixed inset-y-0 right-0 hidden w-2/5 lg:block">
        <ProfileIllustration />
      </aside>
    </>
  );
}
