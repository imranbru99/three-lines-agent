import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Three Lines is a line log. It is not a mood treatment, medical record, or clinical tool.",
};

export default function DisclaimerPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Disclaimer</p>
      <h1>A line log, not a treatment</h1>
      <hr className="gold-rule" />
      <p>
        Three Lines does not diagnose, treat, or score a mood. It does not interpret the sentences. A complete day
        means three non-empty lines after trimming. An incomplete day means at least one line is blank. Neither state
        is a health finding.
      </p>
      <p>
        If you need care, use a person or service that can actually give it. This desk will still be here for ordinary
        sentences about keys, letters, trains, and bills.
      </p>
    </article>
  );
}
