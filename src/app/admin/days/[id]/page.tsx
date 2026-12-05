import { notFound } from "next/navigation";
import { DayForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { LineSheet } from "@/components/bits";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatDay, readQuery } from "@/lib/format";
import { can } from "@/lib/permissions";
import { deleteDay } from "@/server/day-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Day" };

export default async function AdminDayPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("days.read.all");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const day = await prisma.dayLine.findUnique({ where: { id }, include: { user: true } });
  if (!day) notFound();
  const people = await prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
  const writable = can(actor, "days.write.all");
  return (
    <div className="stack">
      <Flash saved={query.saved} error={query.error} savedText="Sheet saved." />
      <LineSheet
        kicker={`${formatDay(day.loggedOn)} · ${day.user.email}`}
        lineOne={day.lineOne}
        lineTwo={day.lineTwo}
        lineThree={day.lineThree}
      />
      {writable ? (
        <>
          <DayForm
            returnTo="/admin/days"
            people={people}
            initial={{
              id: day.id,
              userId: day.userId,
              loggedOn: isoDate(day.loggedOn),
              lineOne: day.lineOne,
              lineTwo: day.lineTwo,
              lineThree: day.lineThree,
            }}
          />
          <form action={deleteDay} className="paper">
            <input type="hidden" name="id" value={day.id} />
            <input type="hidden" name="returnTo" value="/admin/days" />
            <label className="check">
              <input type="checkbox" name="confirm" />
              <span>Remove this sheet</span>
            </label>
            <button className="btn btn-danger" type="submit">
              Delete day
            </button>
          </form>
        </>
      ) : (
        <p>You can read this sheet. Editing is closed.</p>
      )}
    </div>
  );
}
