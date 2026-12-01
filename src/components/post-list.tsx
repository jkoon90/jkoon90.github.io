import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatDate, type PostMeta } from "@/lib/posts";

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="divide-y divide-white/5">
      {posts.map((post) => (
        <li key={post.slug} className="py-6">
          <Link href={`/blog/${post.slug}/`} className="group block">
            <div className="flex items-center gap-3 text-sm text-[#8888a0] mb-2">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes}분</span>
              {post.draft && <Badge variant="accent">draft</Badge>}
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-[#a5a0ff] transition-colors mb-2">
              {post.title}
            </h3>
            <p className="text-[#8888a0] leading-relaxed">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
