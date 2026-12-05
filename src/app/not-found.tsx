import Link from "next/link";
import { Logo } from "@/components/bits";

export default function NotFound() {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "3rem 0" }}>
      <Logo />
      <p className="kicker">Missing</p>
      <h1>This page is not in the ledger</h1>
      <hr className="gold-rule" />
      <p>The address you asked for is not part of Three Lines. The week count is unchanged.</p>
      <p className="cluster">
        <Link className="btn btn-ink" href="/">
          Back to the ledger
        </Link>
        <Link className="btn btn-line" href="/login">
          Sign in
        </Link>
      </p>
    </main>
  );
}
