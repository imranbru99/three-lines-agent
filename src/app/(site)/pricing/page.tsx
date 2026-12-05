import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed tiers for a Three Lines desk. This install does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap prose">
      <div className="narrow">
        <p className="kicker">Pricing</p>
        <h1>Tiers for planning, not for checkout</h1>
        <hr className="gold-rule" />
        <p>
          The figures below are a public list. This install does not take a card, open a checkout, or email an invoice.
          A new member desk is free to open from the register page.
        </p>
      </div>
      <div className="grid-3" style={{ marginTop: "1rem" }}>
        {plans.map((plan) => (
          <article className="paper" key={plan.id}>
            <p className="kicker">{plan.highlighted ? "Usual desk" : "Tier"}</p>
            <h2>{plan.name}</h2>
            <p className="stat-num">
              {plan.price} <span className="small muted">{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </article>
  );
}
