import Link from "next/link";
import { Logo } from "@/components/bits";

export const metadata = {
  title: "Closed",
  description: "This desk is closed to the signed-in role. Staff cannot edit roles or delete users.",
};

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "3rem 0" }}>
      <Logo />
      <p className="kicker">Closed</p>
      <h1>This desk is closed to your role</h1>
      <hr className="gold-rule" />
      <p>
        Members write their own three lines. Staff may edit days and run the week-count job. Staff cannot edit roles or
        delete users. If you reached this page, the server refused the action.
      </p>
      <p className="cluster">
        <Link className="btn btn-ink" href="/dashboard">
          Back to your desk
        </Link>
        <Link className="btn btn-line" href="/">
          Home
        </Link>
      </p>
    </main>
  );
}
