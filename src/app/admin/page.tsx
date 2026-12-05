import Link from "next/link";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { processJobs } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const actor = await requireDesk();
  const [brand, people, days, pending, counts] = await Promise.all([
    getSettings(),
    prisma.user.count(),
    prisma.dayLine.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.weekCount.findMany({ include: { user: true }, orderBy: { filedAt: "desc" }, take: 6 }),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">{brand.studioName}</p>
        <h1>Admin desk</h1>
        <hr className="gold-rule" />
        <p className="muted">
          Signed in as {actor.name}. countEnabled is {brand.countEnabled ? "on" : "off"}. Pending jobs: {pending}.
        </p>
      </div>
      <div className="grid-3">
        <article className="stat">
          <p className="kicker">People</p>
          <p className="stat-num">{people}</p>
        </article>
        <article className="stat">
          <p className="kicker">Line sheets</p>
          <p className="stat-num">{days}</p>
        </article>
        <article className="stat">
          <p className="kicker">Pending jobs</p>
          <p className="stat-num">{pending}</p>
        </article>
      </div>
      <form action={processJobs}>
        <button className="btn btn-ink" type="submit">
          Run THREE_COUNT jobs
        </button>
      </form>
      <h2>Latest filed counts</h2>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Member</th>
              <th>Week</th>
              <th>Count</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {counts.map((row) => (
              <tr key={row.id}>
                <td>{row.user.email}</td>
                <td>{isoDate(row.weekStart)}</td>
                <td>{row.count}</td>
                <td>{formatStamp(row.filedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <Link href="/admin/jobs">Open the queue</Link>
      </p>
    </div>
  );
}
