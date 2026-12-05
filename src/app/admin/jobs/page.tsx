import Link from "next/link";
import { Flash } from "@/components/flash";
import { isoDate, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { enqueueCount, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const query = await readQuery(searchParams);
  const [brand, jobs, people] = await Promise.all([
    getSettings(),
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  const extra =
    query.processed !== undefined
      ? `Processed ${query.processed}. Completed ${query.completed}. Failed ${query.failed}.`
      : undefined;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Jobs</p>
        <h1>THREE_COUNT queue</h1>
        <hr className="gold-rule" />
        <p className="muted">countEnabled is {brand.countEnabled ? "on" : "off"}. The same queue runs from npm run jobs.</p>
      </div>
      <Flash saved={query.saved} error={query.error} extra={extra} savedText="Queue updated." />
      <form action={processJobs}>
        <button className="btn btn-ink" type="submit">
          Run THREE_COUNT jobs
        </button>
      </form>
      <form action={enqueueCount} className="paper">
        <h2>Queue a week</h2>
        <label className="field">
          <span>Member</span>
          <select name="userId" required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Any day in the week</span>
          <input name="day" type="date" defaultValue={isoDate(todayStamp())} required />
        </label>
        <button className="btn btn-line" type="submit">
          Queue THREE_COUNT
        </button>
      </form>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatStamp(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
