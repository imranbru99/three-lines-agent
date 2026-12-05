import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How it works",
  description: "Write three lines, trim them, and let THREE_COUNT file the complete days in the current week.",
};

export default function HowPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">How it works</p>
      <h1>Write the day, then file the week</h1>
      <hr className="gold-rule" />
      <ol>
        <li>Sign in and open a day. Put a short sentence on line one, line two, and line three.</li>
        <li>The desk trims each line. A line of spaces becomes empty. If any line is empty, the day is incomplete.</li>
        <li>Saving queues THREE_COUNT for that member and that Monday-to-Sunday week.</li>
        <li>
          An admin runs the queue from the admin button, or someone with the install runs <code>npm run jobs</code>. The
          flag <code>countEnabled</code> must be on, or the job fails and does not write a number.
        </li>
        <li>The filed count is how many complete days are in the current week. The incomplete day is not counted.</li>
      </ol>
      <p>
        The week page shows the live total beside the filed number. They match after a successful job. If you edit a
        line later, the live total can move while the filed count waits for the next run.
      </p>
      <p>
        <Link href="/the-rule">The completeness rule</Link> and <Link href="/the-week">the week window</Link> spell this
        out in more detail.
      </p>
    </article>
  );
}
