import Link from "next/link";
import { notFound } from "next/navigation";
import { LineSheet } from "@/components/bits";
import { Flash } from "@/components/flash";
import { PrintButton } from "@/components/print-button";
import { prisma } from "@/lib/db";
import { formatDay, readQuery } from "@/lib/format";
import { deleteDay } from "@/server/day-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Day" };

export default async function DayPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await readQuery(searchParams);
  const day = await prisma.dayLine.findUnique({ where: { id } });
  if (!day || day.userId !== user.id) notFound();
  return (
    <div className="narrow stack">
      <Flash saved={query.saved} error={query.error} savedText="The three lines are saved. THREE_COUNT is queued." />
      <LineSheet
        kicker={formatDay(day.loggedOn)}
        title="Line sheet"
        lineOne={day.lineOne}
        lineTwo={day.lineTwo}
        lineThree={day.lineThree}
      />
      <div className="cluster no-print">
        <Link className="btn btn-ink" href={`/days/${day.id}/edit`}>
          Edit
        </Link>
        <PrintButton />
        <Link className="btn btn-line" href="/days">
          All days
        </Link>
      </div>
      <form action={deleteDay} className="paper no-print">
        <input type="hidden" name="id" value={day.id} />
        <input type="hidden" name="returnTo" value="/days" />
        <label className="check">
          <input type="checkbox" name="confirm" />
          <span>Remove this sheet from the log</span>
        </label>
        <button className="btn btn-danger" type="submit">
          Delete day
        </button>
      </form>
    </div>
  );
}
