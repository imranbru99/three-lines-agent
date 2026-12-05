import Link from "next/link";
import { LineSheet } from "@/components/bits";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { isCompleteDay, currentWeek } from "@/lib/lines";
import { getSettings } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [week, brand, recent] = await Promise.all([
    currentWeek(user.id),
    getSettings(),
    prisma.dayLine.findMany({ where: { userId: user.id }, orderBy: { loggedOn: "desc" }, take: 5 }),
  ]);
  const mismatch = week.filed !== null && week.filed !== week.live;

  return (
    <div className="stack">
      <div>
        <p className="kicker">Desk</p>
        <h1>Good day, {user.name.split(" ")[0]}</h1>
        <hr className="gold-rule" />
      </div>
      <div className="grid-3">
        <article className="stat">
          <p className="kicker">Filed this week</p>
          <p className="stat-num">{week.filed === null ? "—" : week.filed}</p>
          <p className="muted small">Week of {isoDate(week.start)}</p>
        </article>
        <article className="stat">
          <p className="kicker">Complete days now</p>
          <p className="stat-num">{week.live}</p>
          <p className="muted small">Incomplete days are not in this number</p>
        </article>
        <article className="stat">
          <p className="kicker">countEnabled</p>
          <p className="stat-num">{brand.countEnabled ? "On" : "Off"}</p>
          <p className="muted small">{brand.studioName}</p>
        </article>
      </div>
      <p>
        The filed count is {week.filed === null ? "not written yet" : week.filed}. Complete days in this week currently
        total {week.live}.
        {mismatch
          ? " The sheets have changed since the last filing. The filed count stays until THREE_COUNT runs again."
          : " They match when the job has run on the current sheets."}{" "}
        An admin runs the job from the admin button, or the install runs <code>npm run jobs</code>.
      </p>
      <div className="cluster">
        <Link className="btn btn-ink" href="/days/new">
          Write a day
        </Link>
        <Link className="btn btn-line" href="/week">
          This week
        </Link>
      </div>
      <h2>Recent sheets</h2>
      <div className="stack">
        {recent.map((day) => (
          <Link key={day.id} href={`/days/${day.id}`} style={{ textDecoration: "none" }}>
            <LineSheet
              kicker={formatDay(day.loggedOn)}
              lineOne={day.lineOne}
              lineTwo={day.lineTwo}
              lineThree={day.lineThree}
            />
          </Link>
        ))}
        {recent.length === 0 ? <p>No days yet. Write the first three lines.</p> : null}
      </div>
      {recent.some((day) => !isCompleteDay(day.lineOne, day.lineTwo, day.lineThree)) ? (
        <p className="muted">A sheet marked incomplete stays in the log and is left out of THREE_COUNT.</p>
      ) : null}
    </div>
  );
}
