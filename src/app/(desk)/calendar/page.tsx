import Link from "next/link";
import { WEEKDAYS, isoDate, monthBounds, parseMonth, shiftMonth, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { isCompleteDay } from "@/lib/lines";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  const key = parseMonth(query.month, todayStamp());
  const [year, month] = key.split("-").map(Number);
  const { start, end } = monthBounds(year, month - 1);
  const days = await prisma.dayLine.findMany({
    where: { userId: user.id, loggedOn: { gte: start, lte: end } },
  });
  const byDate = new Map(days.map((day) => [isoDate(day.loggedOn), day]));
  const lead = (start.getUTCDay() + 6) % 7;
  const count = end.getUTCDate();
  const cells = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: count }, (_, index) => index + 1),
  ];
  return (
    <div>
      <div className="split">
        <div>
          <p className="kicker">Calendar</p>
          <h1>
            {new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(start)}
          </h1>
        </div>
        <p className="cluster">
          <Link className="btn btn-line" href={`/calendar?month=${shiftMonth(key, -1)}`}>
            Previous
          </Link>
          <Link className="btn btn-line" href={`/calendar?month=${shiftMonth(key, 1)}`}>
            Next
          </Link>
        </p>
      </div>
      <hr className="gold-rule" />
      <p className="muted">A cell shows how many lines are filled. Three means the day is complete and can be counted.</p>
      <div className="cal" aria-hidden="true">
        {WEEKDAYS.map((name) => (
          <div className="cal-head" key={name}>
            {name}
          </div>
        ))}
      </div>
      <div className="cal">
        {cells.map((day, index) => {
          if (!day) return <div className="cal-empty" key={`e-${index}`} />;
          const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
          const row = byDate.get(isoDate(date));
          const filled = row ? [row.lineOne, row.lineTwo, row.lineThree].filter((line) => line.trim()).length : 0;
          const complete = row ? isCompleteDay(row.lineOne, row.lineTwo, row.lineThree) : false;
          if (!row) {
            return (
              <div className="cal-day" key={day}>
                <strong>{day}</strong>
              </div>
            );
          }
          return (
            <Link className="cal-day" key={day} href={`/days/${row.id}`}>
              <strong>{day}</strong>
              <span className={complete ? "pill pill-ok" : "pill pill-warn"}>{filled}/3</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
