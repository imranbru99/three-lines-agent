import { WEEKDAYS, addDays, isoDate, weekStartOf, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { isCompleteDay } from "@/lib/lines";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Charts" };

export default async function ChartsPage() {
  await requireDesk();
  const start = weekStartOf(todayStamp());
  const days = await prisma.dayLine.findMany({
    where: { loggedOn: { gte: start, lt: addDays(start, 7) } },
  });
  const buckets = WEEKDAYS.map((label, index) => {
    const date = isoDate(addDays(start, index));
    const rows = days.filter((day) => isoDate(day.loggedOn) === date);
    const complete = rows.filter((day) => isCompleteDay(day.lineOne, day.lineTwo, day.lineThree)).length;
    return { label, complete, sheets: rows.length };
  });
  const max = Math.max(1, ...buckets.map((bucket) => bucket.sheets));
  return (
    <div>
      <p className="kicker">Charts</p>
      <h1>This week across the install</h1>
      <hr className="gold-rule" />
      <p>Each bar is the number of line sheets on that weekday. The figure beside it is how many of those sheets are complete.</p>
      {buckets.map((bucket) => (
        <div className="bar-row" key={bucket.label}>
          <span>{bucket.label}</span>
          <div className="bar" aria-hidden="true">
            <span style={{ width: `${(bucket.sheets / max) * 100}%` }} />
          </div>
          <span>
            {bucket.complete} complete / {bucket.sheets} sheets
          </span>
        </div>
      ))}
    </div>
  );
}
