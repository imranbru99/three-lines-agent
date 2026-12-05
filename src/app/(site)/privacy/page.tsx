import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Three Lines stores: account details, three lines a day, week counts, and in-desk notices.",
};

export default function PrivacyPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Privacy</p>
      <h1>What stays on this install</h1>
      <hr className="gold-rule" />
      <p>
        An account holds a name, an email, an optional phone and address, a password hash, and a role. A day holds a
        calendar date and up to three lines. A week count holds a Monday and a whole number. Notices, audit rows, and
        contact messages stay in the same SQLite file.
      </p>
      <p>
        The session is an HS256 JWT in an httpOnly cookie. Passwords are hashed with bcrypt. The desk does not send
        email, does not run a checkout, and does not upload files. CSV downloads are available only after you sign in,
        and the full install export needs the export permission.
      </p>
      <p>
        You can edit your profile and turn week-count notices off. An admin can deactivate an account. Deleting an
        account removes that person’s days and filed counts. Staff cannot delete users.
      </p>
    </article>
  );
}
