import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { deleteMessage } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article className="narrow prose">
      <p className="kicker">{formatStamp(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <hr className="gold-rule" />
      <p>
        {message.name} · {message.email}
      </p>
      <p>{message.message}</p>
      <form action={deleteMessage}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn btn-danger" type="submit">
          Remove message
        </button>
      </form>
    </article>
  );
}
