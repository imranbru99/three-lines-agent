import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { completeLabel, formatDay, readQuery } from "@/lib/format";
import { isCompleteDay } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Days" };

export default async function DaysPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const days = await prisma.dayLine.findMany({ where: { userId: user.id }, orderBy: { loggedOn: "desc" } });
  return (
    <div>
      <div className="split">
        <div>
          <p className="kicker">Log</p>
          <h1>Your days</h1>
        </div>
        <Link className="btn btn-ink" href="/days/new">
          Write a day
        </Link>
      </div>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="The sheet was removed. THREE_COUNT is queued for that week." />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Day</th>
              <th>Lines filled</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => {
              const complete = isCompleteDay(day.lineOne, day.lineTwo, day.lineThree);
              const filled = [day.lineOne, day.lineTwo, day.lineThree].filter((line) => line.trim()).length;
              return (
                <tr key={day.id}>
                  <td>
                    <Link href={`/days/${day.id}`}>{formatDay(day.loggedOn)}</Link>
                  </td>
                  <td>{filled} of 3</td>
                  <td>
                    <span className={complete ? "pill pill-ok" : "pill pill-warn"}>{completeLabel(complete)}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {days.length === 0 ? <p>No days yet.</p> : null}
    </div>
  );
}
