import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boundaries",
  description: "What Three Lines refuses: mood scores, treatment, email, checkout, uploads, and a live model.",
};

export default function BoundariesPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Boundaries</p>
      <h1>What this desk will not do</h1>
      <hr className="gold-rule" />
      <ul>
        <li>It will not score a mood or suggest how a day felt.</li>
        <li>It will not count a day unless line one, line two, and line three are all non-empty after trimming.</li>
        <li>It will not file a week number when countEnabled is off.</li>
        <li>It will not let staff edit roles or delete users.</li>
        <li>It will not send email, take payment, accept an upload, or call a live model.</li>
      </ul>
      <p>
        The gold rule is one line on the page. It marks the sheet. It is not a progress bar and not a streak.
      </p>
    </article>
  );
}
