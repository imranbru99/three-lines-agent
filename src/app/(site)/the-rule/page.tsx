import type { Metadata } from "next";
import { LineSheet } from "@/components/bits";

export const metadata: Metadata = {
  title: "The rule",
  description: "A day is complete only when line one, line two, and line three are non-empty after trimming.",
};

export default function RulePage() {
  return (
    <article className="wrap prose">
      <div className="narrow">
        <p className="kicker">The rule</p>
        <h1>Complete means three lines with text after trim</h1>
        <hr className="gold-rule" />
        <p>
          Trimming removes spaces at the ends and collapses runs of spaces inside a line. What remains must be
          non-empty on line one, on line two, and on line three. One blank place makes the whole day incomplete.
        </p>
        <p>
          An incomplete day is still a record. You can open it, print it, and export it. THREE_COUNT skips it. Filling
          the blank later makes the day eligible for the next filing. Until that job runs, the filed count stays at the
          last number written.
        </p>
      </div>
      <div className="grid-2" style={{ marginTop: "1.2rem" }}>
        <LineSheet
          kicker="Counted"
          title="All three places hold a sentence"
          lineOne="I filed the insurance letter in the blue drawer."
          lineTwo="The kitchen tap dripped until I tightened the packing nut."
          lineThree="I left a note for the window cleaner about Thursday."
        />
        <LineSheet
          kicker="Not counted"
          title="Two lines, then a blank"
          lineOne="The train from the junction ran eight minutes late."
          lineTwo="I bought a book of stamps and one brown envelope."
          lineThree=""
        />
      </div>
    </article>
  );
}
