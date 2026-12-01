import Link from "next/link";
import { PostList } from "@/components/post-list";
import { SectionHeader } from "@/components/ui/section-header";
import type { PostMeta } from "@/lib/posts";

export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader title="Writing" subtitle="최근 글" />
        <PostList posts={posts} />
        <div className="text-center mt-8">
          <Link href="/blog/" className="text-[#6c63ff] hover:text-[#a5a0ff] font-semibold">
            전체 글 보기 →
          </Link>
        </div>
      </div>
    </section>
  );
}
