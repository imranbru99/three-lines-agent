import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on the completeness rule, the week file, and why Three Lines is a line log.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Journal</p>
      <h1>Notes from the ledger</h1>
      <hr className="gold-rule" />
      <div className="stack">
        {posts.map((post) => (
          <article key={post.id} className="paper">
            <p className="muted small">
              {post.authorName} · {formatDay(post.publishedAt)}
            </p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
        {posts.length === 0 ? <p>No posts are published yet.</p> : null}
      </div>
    </article>
  );
}
