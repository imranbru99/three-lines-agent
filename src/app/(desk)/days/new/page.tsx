import { DayForm } from "@/components/forms";
import { isoDate, todayStamp } from "@/lib/dates";
import { requireUser } from "@/server/session";

export const metadata = { title: "Write a day" };

export default async function NewDayPage() {
  await requireUser();
  return (
    <div className="narrow">
      <p className="kicker">New sheet</p>
      <h1>Write three lines</h1>
      <hr className="gold-rule" />
      <p>Leave a line blank if you are not finished. The day is stored, and it is not counted until all three have text.</p>
      <DayForm returnTo="/days" people={null} defaultDay={isoDate(todayStamp())} />
    </div>
  );
}
