import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Week counts" };

export default async function CountsPage() {
  await requirePermission("days.read.all");
  const rows = await prisma.weekCount.findMany({
    include: { user: true },
    orderBy: [{ weekStart: "desc" }, { user: { email: "asc" } }],
  });
  return (
    <div>
      <p className="kicker">Counts</p>
      <h1>Filed week numbers</h1>
      <hr className="gold-rule" />
      <p>Each row is a whole number of complete days. An incomplete day is not inside the number.</p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Member</th>
              <th>Week of</th>
              <th>Count</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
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
    </div>
  );
}
