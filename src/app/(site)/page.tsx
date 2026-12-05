import Link from "next/link";
import { LineSheet } from "@/components/bits";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export default async function HomePage() {
  const [brand, quotes, plans] = await Promise.all([
    getSettings(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">{brand.studioName}</p>
          <h1>Three lines. One gold rule. A week that counts only finished days.</h1>
          <hr className="gold-rule" />
          <p>
            Write line one, line two, and line three. A day is complete only when all three are non-empty after
            trimming. THREE_COUNT files how many of those complete days sit in the current Monday-to-Sunday week. A day
            that stops early stays in the log and is left out of the number.
          </p>
          <p className="cluster">
            <Link className="btn btn-ink" href="/register">
              Open a desk
            </Link>
            <Link className="btn btn-line" href="/the-rule">
              Read the rule
            </Link>
          </p>
        </div>
        <LineSheet
          kicker="A finished sheet"
          title="Ordinary sentences are enough"
          lineOne="The bakery receipt is in the blue tin."
          lineTwo="I called the landlord about the hall light."
          lineThree="The spare fuses are on the top shelf."
        />
      </section>

      <section className="grid-3" style={{ margin: "1.5rem 0" }}>
        <article className="paper">
          <h2>Trim, then decide</h2>
          <p>Spaces do not make a line. If the third place is blank after trim, the day is incomplete.</p>
        </article>
        <article className="paper">
          <h2>This week only</h2>
          <p>The filed count is a whole number of complete days from Monday through Sunday. Last week stays last week.</p>
        </article>
        <article className="paper">
          <h2>A line log</h2>
          <p>The desk does not score a mood and does not offer treatment. The gold rule is a mark, not a grade.</p>
        </article>
      </section>

      <section className="grid-2" style={{ alignItems: "start" }}>
        <div>
          <p className="kicker">From the desks</p>
          <h2>What people keep</h2>
          <div className="stack">
            {quotes.map((quote) => (
              <blockquote className="paper quote" key={quote.id}>
                <p>“{quote.quote}”</p>
                <p className="muted small">
                  {quote.name} · {quote.role}
                </p>
              </blockquote>
            ))}
          </div>
        </div>
        <div>
          <p className="kicker">Listed prices</p>
          <h2>No checkout on this install</h2>
          <div className="stack">
            {plans.map((plan) => (
              <article className="paper" key={plan.id}>
                <h3>
                  {plan.name} · {plan.price}
                </h3>
                <p className="muted small">{plan.period}</p>
                <p>{plan.description}</p>
              </article>
            ))}
            <Link href="/pricing">See the tiers</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
