import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The desk",
  description: "The member desk holds days, the week file, a calendar, CSV, and notices. Admin holds the job button.",
};

export default function DeskPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">The desk</p>
      <h1>Where the lines are kept</h1>
      <hr className="gold-rule" />
      <p>
        The member desk lists your days, lets you write or edit a sheet, and shows this week beside the filed count.
        The calendar marks a complete day and an incomplete day differently. CSV downloads the sentences and the week
        files. Notices, if you leave them on, repeat the filed count inside the desk. They are not email.
      </p>
      <p>
        Admin and staff share a second desk: people, roles, the day log, the job queue, the journal, messages, audit,
        settings, pricing, quotes, charts, and the media register. The overview and the jobs page both carry a button
        that runs due THREE_COUNT jobs. The same queue runs from <code>npm run jobs</code>.
      </p>
      <p>
        Staff cannot edit roles or delete users. The forms hide those controls, and the server actions refuse the
        request if it is posted anyway. Members do not see the admin desk.
      </p>
      <p>
        <Link href="/login">Sign in</Link> to open the desk that matches your role.
      </p>
    </article>
  );
}
