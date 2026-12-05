import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "About",
  description: "Three Lines is a private day log kept at the Quay Street ledger. A finished day has three trimmed lines.",
};

export default async function AboutPage() {
  const brand = await getSettings();
  return (
    <article className="wrap narrow prose">
      <p className="kicker">About</p>
      <h1>{brand.companyName} is a line log with a strict week</h1>
      <hr className="gold-rule" />
      <p>
        {brand.studioName} keeps one kind of record: three short sentences for a calendar day. The page is cream, one
        gold rule sits above the numbers, and the lines are numbered one, two, and three. Dark mode keeps the same rule
        on a deep ink page.
      </p>
      <p>
        A day is complete only when line one, line two, and line three are all non-empty after trimming. THREE_COUNT
        files how many complete days fall in the current Monday-to-Sunday week. An incomplete day is stored and is not
        counted. The flag countEnabled must be on before that number is written.
      </p>
      <p>
        The house ledger starts with four complete days this week and one day that has only two lines. After the seed
        job runs, the filed count is 4. Those sentences are ordinary notes about a latch, a letter, a library call, and
        a late train. They are not placeholders, and they are not a mood scale.
      </p>
      <p>
        Staff may help with days, the journal, and the job queue. Staff cannot edit roles or delete users. Those server
        actions refuse anyone who is not an admin.
      </p>
    </article>
  );
}
