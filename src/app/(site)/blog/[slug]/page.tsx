import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).map((part) => part.trim()).filter(Boolean);
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <hr className="gold-rule" />
      <p className="muted">
        {post.authorName} · {formatDay(post.publishedAt)}
      </p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">All notes</Link>
      </p>
    </article>
  );
}
