import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function shortDate(date: string) {
  return date.slice(0, 7).replace("-", ".");
}

/** 글 목록 한 줄: 제목 ··· 날짜 (leerob.com 방식) */
export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="-mx-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}/`}
            className="group flex items-baseline justify-between gap-6 rounded-md px-2 py-2 transition-colors hover:bg-gray-100"
          >
            <span className="text-copy-16 text-gray-1000">
              {post.title}
              {post.draft && (
                <span className="ml-2 text-label-13 text-gray-800">draft</span>
              )}
            </span>
            <time
              dateTime={post.date}
              className="shrink-0 text-label-13 text-gray-900"
            >
              {shortDate(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
