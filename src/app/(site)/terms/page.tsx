import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Three Lines desk: your sentences, the week count, and the limits of the install.",
};

export default function TermsPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Terms</p>
      <h1>Use of the ledger</h1>
      <hr className="gold-rule" />
      <p>
        You keep the sentences you write. The desk stores them so you can read them back, count complete days, and
        download a CSV. Do not put another person’s secrets into a line unless you have a reason they would accept.
      </p>
      <p>
        The filed count is a whole number produced by THREE_COUNT under the completeness rule. It is not advice, not a
        grade, and not a promise about how the week went. Listed prices are not an offer to take payment on this
        install.
      </p>
      <p>
        Admin and staff may see days when their role allows it. Staff cannot edit roles or delete users. If the server
        refuses an action, the refusal stands even when a form is altered in the browser.
      </p>
    </article>
  );
}
