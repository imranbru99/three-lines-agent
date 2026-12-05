import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The week",
  description: "THREE_COUNT files complete days in the current Monday-to-Sunday week. Incomplete days are excluded.",
};

export default function WeekExplainerPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">The week</p>
      <h1>Monday to Sunday, complete days only</h1>
      <hr className="gold-rule" />
      <p>
        The current week begins on Monday at noon UTC in the ledger’s day stamp and runs seven days. THREE_COUNT counts
        line sheets whose day falls inside that window and whose three lines are all non-empty after trimming.
      </p>
      <p>
        The house seed places four complete days and one two-line day inside that window. The filed count is 4. The
        fifth sheet is visible on the member’s week page with an incomplete mark. It does not add one to the number.
      </p>
      <p>
        countEnabled is the switch. On means the job may write the whole number and, if you asked for notices, leave a
        note on the desk. Off means the job fails closed and the previous filed count is left alone.
      </p>
      <p>
        A sheet from an earlier week can remain in the calendar and the CSV. It is outside this window, so it cannot
        change this week’s file.
      </p>
    </article>
  );
}
