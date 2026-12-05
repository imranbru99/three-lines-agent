import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { markAllRead, markRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div>
      <div className="split">
        <div>
          <p className="kicker">Notices</p>
          <h1>Inside the desk</h1>
        </div>
        <form action={markAllRead}>
          <button className="btn btn-line" type="submit">
            Mark all read
          </button>
        </form>
      </div>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Notices marked read." />
      <div className="stack">
        {notes.map((note) => (
          <article className="paper" key={note.id}>
            <p className="muted small">
              {formatStamp(note.createdAt)} · {note.read ? "Read" : "New"}
            </p>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            {note.read ? null : (
              <form action={markRead}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn btn-line" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </article>
        ))}
        {notes.length === 0 ? <p>No notices yet. A filed week count can leave one here.</p> : null}
      </div>
    </div>
  );
}
