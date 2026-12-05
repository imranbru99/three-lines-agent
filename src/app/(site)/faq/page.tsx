import type { Metadata } from "next";
import { FAQ } from "@/lib/copy";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about complete days, THREE_COUNT, countEnabled, roles, and what this line log does not do.",
};

export default function FaqPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">FAQ</p>
      <h1>Questions the desk is asked</h1>
      <hr className="gold-rule" />
      {FAQ.map((item) => (
        <section key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </section>
      ))}
    </article>
  );
}
