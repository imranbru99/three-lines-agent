import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Three Lines desk.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const nextPath = one(params.next) || "/dashboard";
  const safe = nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/dashboard";
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Sign in</p>
      <h1>Open your desk</h1>
      <hr className="gold-rule" />
      <LoginForm nextPath={safe} />
      <p className="muted small">
        Seeded desks: admin@threelines.test, staff@threelines.test, and user@threelines.test. Passwords are in the
        README for this install. <Link href="/register">Create a member desk</Link>.
      </p>
    </article>
  );
}
