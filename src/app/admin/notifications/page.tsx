import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <div>
      <p className="kicker">Notices</p>
      <h1>Across accounts</h1>
      <hr className="gold-rule" />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Member</th>
              <th>Title</th>
              <th>Read</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note.id}>
                <td>{formatStamp(note.createdAt)}</td>
                <td>{note.user.email}</td>
                <td>
                  {note.title}
                  <div className="muted small">{note.body}</div>
                </td>
                <td>{note.read ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {notes.length === 0 ? <p>No notices yet.</p> : null}
    </div>
  );
}
