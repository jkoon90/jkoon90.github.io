import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: site.blogDescription,
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Blog</h1>
      <p className="text-[#8888a0] mb-10">{site.blogDescription}</p>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <p className="text-[#8888a0] py-12 text-center">첫 글을 준비하고 있어요.</p>
      )}
    </main>
  );
}
