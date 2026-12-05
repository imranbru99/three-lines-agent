import Link from "next/link";
import { Logo } from "@/components/bits";

export const metadata = {
  title: "Server error",
  description: "The desk could not complete that request. The week count is unchanged.",
};

export default function ServerErrorPage() {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "3rem 0" }}>
      <Logo />
      <p className="kicker">Server</p>
      <h1>The desk could not complete that request</h1>
      <hr className="gold-rule" />
      <p>
        Something on the server stopped this view. Refresh, or return home. THREE_COUNT does not run from this page, and
        no line is saved here.
      </p>
      <p className="cluster">
        <Link className="btn btn-ink" href="/">
          Home
        </Link>
        <Link className="btn btn-line" href="/contact">
          Contact the ledger
        </Link>
      </p>
    </main>
  );
}
