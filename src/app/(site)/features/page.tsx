import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Three numbered lines, a completeness rule, THREE_COUNT, CSV, roles, and a dark and light toggle.",
};

const FEATURES = [
  ["Three numbered lines", "Each day is a sheet with line one, line two, and line three. One gold rule sits above them."],
  ["Trim rule", "A day is complete only when every line is non-empty after trimming. Spaces alone are empty."],
  ["Week count", "THREE_COUNT files a whole number of complete days in the current week. The countEnabled flag turns filing on or off."],
  ["Incomplete days", "A day with one or two lines stays in the log. It is not counted."],
  ["CSV", "Download your days and your filed counts. The install export is limited to people allowed to see every log."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete users. Those refusals happen in server actions."],
  ["Journal", "Published posts explain the rule in plain sentences. Admins and staff can edit them."],
  ["Dark and light", "The toggle keeps the cream page or the ink page. The gold rule stays in both."],
] as const;

export default function FeaturesPage() {
  return (
    <article className="wrap prose">
      <div className="narrow">
        <p className="kicker">Features</p>
        <h1>What the ledger actually does</h1>
        <hr className="gold-rule" />
        <p>There is no Redis, no email delivery, no checkout, no file upload, and no live model writing lines for you.</p>
      </div>
      <div className="grid-2" style={{ marginTop: "1rem" }}>
        {FEATURES.map(([title, body]) => (
          <article className="paper" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
