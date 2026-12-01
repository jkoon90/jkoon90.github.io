import type { Metadata } from "next";
import Link from "next/link";
import { Column } from "@/components/column";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description: site.blogDescription,
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <Column>
      <main>
        <Link
          href="/"
          className="text-label-14 text-gray-900 hover:text-gray-1000"
        >
          ← 배준경
        </Link>
        <h1 className="mt-8 text-heading-24 text-gray-1000">Writing</h1>
        <p className="mt-2 mb-8 text-copy-14 text-gray-900">
          {site.blogDescription}
        </p>
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="text-copy-16 text-gray-900">첫 글을 준비하고 있어요.</p>
        )}
      </main>
    </Column>
  );
}
