import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { completeLabel, formatDay, readQuery } from "@/lib/format";
import { isCompleteDay } from "@/lib/lines";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All days" };

export default async function AdminDaysPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("days.read.all");
  const query = await readQuery(searchParams);
  const days = await prisma.dayLine.findMany({
    include: { user: true },
    orderBy: { loggedOn: "desc" },
    take: 200,
  });
  return (
    <div>
      <p className="kicker">Days</p>
      <h1>Every line sheet</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Sheet removed." />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Day</th>
              <th>Member</th>
              <th>Status</th>
              <th>Line 1</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => {
              const complete = isCompleteDay(day.lineOne, day.lineTwo, day.lineThree);
              return (
                <tr key={day.id}>
                  <td>
                    <Link href={`/admin/days/${day.id}`}>{formatDay(day.loggedOn)}</Link>
                  </td>
                  <td>{day.user.email}</td>
                  <td>
                    <span className={complete ? "pill pill-ok" : "pill pill-warn"}>{completeLabel(complete)}</span>
                  </td>
                  <td>{day.lineOne || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
