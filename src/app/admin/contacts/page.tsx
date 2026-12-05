import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("messages.read");
  const query = await readQuery(searchParams);
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <p className="kicker">Messages</p>
      <h1>Contact desk</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Message removed." />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{formatStamp(message.createdAt)}</td>
                <td>{message.email}</td>
                <td>
                  <Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {messages.length === 0 ? <p>No messages yet.</p> : null}
    </div>
  );
}
