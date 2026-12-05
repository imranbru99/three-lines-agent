import { notFound } from "next/navigation";
import { BlogForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="narrow stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>{post.title}</h1>
        <hr className="gold-rule" />
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Post saved." />
      <BlogForm
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          authorName: post.authorName,
          published: post.published,
        }}
      />
      <form action={deletePost} className="paper">
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          <span>Delete this post</span>
        </label>
        <button className="btn btn-danger" type="submit">
          Delete post
        </button>
      </form>
    </div>
  );
}
