import type { Metadata } from "next";
import Link from "next/link";
import { Column } from "@/components/column";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/components/mdx-components";
import { PostSourcesNote } from "@/components/post-sources";
import { formatDate, getAllPosts, getPost } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// output: "export"는 빈 배열을 허용하지 않는다. 공개 글이 하나도 없을 때만
// 자리표시자 경로를 만들고, 해당 페이지는 notFound()로 404 처리한다.
const EMPTY_PLACEHOLDER = "__empty";

export function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) return [{ slug: EMPTY_PLACEHOLDER }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.url],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          [
            rehypePrettyCode,
            {
              theme: { light: "github-light", dark: "github-dark-dimmed" },
              keepBackground: false,
            },
          ],
        ],
      },
    },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "ko-KR",
    keywords: post.tags.join(", "),
    url: absoluteUrl(`/blog/${post.slug}/`),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}/`),
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <Column>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Link
          href="/blog/"
          className="text-label-14 text-gray-900 hover:text-gray-1000"
        >
          ← Writing
        </Link>
        <article className="mt-8">
          <header className="mb-10">
            <h1 className="text-heading-32 text-gray-1000">{post.title}</h1>
            <p className="mt-3 text-label-13 text-gray-900">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && <> · 수정 {formatDate(post.updated)}</>}
              {" · "}
              {post.readingMinutes}분
              {post.tags.length > 0 && <> · {post.tags.join(", ")}</>}
              {post.draft && <> · draft</>}
            </p>
          </header>
          <div className="article">{content}</div>
          {post.sources && <PostSourcesNote sources={post.sources} />}
        </article>
      </main>
    </Column>
  );
}
