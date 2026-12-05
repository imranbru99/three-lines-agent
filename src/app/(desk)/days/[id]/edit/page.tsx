import { notFound } from "next/navigation";
import { DayForm } from "@/components/forms";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit day" };

export default async function EditDayPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const day = await prisma.dayLine.findUnique({ where: { id } });
  if (!day || day.userId !== user.id) notFound();
  return (
    <div className="narrow">
      <p className="kicker">Edit</p>
      <h1>Change the three lines</h1>
      <hr className="gold-rule" />
      <DayForm
        returnTo="/days"
        people={null}
        initial={{
          id: day.id,
          userId: day.userId,
          loggedOn: isoDate(day.loggedOn),
          lineOne: day.lineOne,
          lineTwo: day.lineTwo,
          lineThree: day.lineThree,
        }}
      />
    </div>
  );
}
