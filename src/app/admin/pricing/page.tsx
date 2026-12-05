import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing" };

export default async function AdminPricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Pricing</p>
        <h1>Listed tiers</h1>
        <hr className="gold-rule" />
        <p>These figures are public copy. The desk does not take payment.</p>
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Pricing saved." />
      {plans.map((plan) => (
        <form action={savePlan} className="paper" key={plan.id}>
          <input type="hidden" name="id" value={plan.id} />
          <div className="grid-2">
            <label className="field">
              <span>Name</span>
              <input name="name" defaultValue={plan.name} />
            </label>
            <label className="field">
              <span>Price</span>
              <input name="price" defaultValue={plan.price} />
            </label>
            <label className="field">
              <span>Period</span>
              <input name="period" defaultValue={plan.period} />
            </label>
            <label className="field">
              <span>Order</span>
              <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
            </label>
          </div>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlight on the public page</span>
          </label>
          <button className="btn btn-ink" type="submit">
            Save tier
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form action={deletePlan} key={`del-${plan.id}`}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-danger" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
      <form action={savePlan} className="paper">
        <h2>Add a tier</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Price</span>
          <input name="price" required />
        </label>
        <label className="field">
          <span>Period</span>
          <input name="period" defaultValue="per month" />
        </label>
        <label className="field">
          <span>Description</span>
          <textarea name="description" required />
        </label>
        <label className="field">
          <span>Features, one per line</span>
          <textarea name="features" required />
        </label>
        <label className="field">
          <span>Order</span>
          <input name="sortOrder" type="number" defaultValue={4} />
        </label>
        <button className="btn btn-ink" type="submit">
          Add tier
        </button>
      </form>
    </div>
  );
}
