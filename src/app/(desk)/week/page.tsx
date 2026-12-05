import Link from "next/link";
import { addDays, isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { currentWeek, isCompleteDay } from "@/lib/lines";
import { getSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "This week" };

export default async function WeekPage() {
  const user = await requireUser();
  const [week, brand] = await Promise.all([currentWeek(user.id), getSettings()]);
  const days = await prisma.dayLine.findMany({
    where: { userId: user.id, loggedOn: { gte: week.start, lt: addDays(week.start, 7) } },
    orderBy: { loggedOn: "asc" },
  });
  const byDate = new Map(days.map((day) => [isoDate(day.loggedOn), day]));
  return (
    <div>
      <p className="kicker">Week</p>
      <h1>Week of {isoDate(week.start)}</h1>
      <hr className="gold-rule" />
      <p className="muted">
        countEnabled is {brand.countEnabled ? "on" : "off"}. Filed count: {week.filed === null ? "not filed" : week.filed}.
        Complete days on the sheets now: {week.live}. An incomplete day is not counted.
      </p>
      {week.filed !== null && week.filed !== week.live ? (
        <p className="banner">The sheets have changed. The filed count is still {week.filed} until THREE_COUNT runs.</p>
      ) : null}
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Day</th>
              <th>Line 1</th>
              <th>Line 2</th>
              <th>Line 3</th>
              <th>Counted</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 7 }, (_, index) => {
              const date = addDays(week.start, index);
              const day = byDate.get(isoDate(date));
              const complete = day ? isCompleteDay(day.lineOne, day.lineTwo, day.lineThree) : false;
              return (
                <tr key={isoDate(date)}>
                  <td>{day ? <Link href={`/days/${day.id}`}>{formatDay(date)}</Link> : formatDay(date)}</td>
                  <td>{day?.lineOne || "—"}</td>
                  <td>{day?.lineTwo || "—"}</td>
                  <td>{day?.lineThree || "—"}</td>
                  <td>{day ? (complete ? "Yes" : "No") : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
