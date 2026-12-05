import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Quay Street ledger. Messages stay in the admin desk. No email is sent.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await readQuery(searchParams);
  const brand = await getSettings();
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Contact</p>
      <h1>Write to {brand.studioName}</h1>
      <hr className="gold-rule" />
      <p>
        Messages are stored for the admin desk. Nothing is emailed. For the software itself, write to Imran Ahmed at{" "}
        <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>. Ledger mail on this install is {brand.supportEmail}.
      </p>
      <Flash saved={query.saved} savedText="The message is in the desk. No email was sent." />
      <ContactForm />
    </article>
  );
}
