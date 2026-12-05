import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Register",
  description: "Open a member desk and start a three-line day log.",
};

export default function RegisterPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Register</p>
      <h1>Open a member desk</h1>
      <hr className="gold-rule" />
      <p>A new account is a member. Members write their own days and read their own filed count.</p>
      <RegisterForm />
      <p>
        Already have a desk? <Link href="/login">Sign in</Link>.
      </p>
    </article>
  );
}
