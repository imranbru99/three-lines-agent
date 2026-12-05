import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Quotes</p>
        <h1>Public lines</h1>
        <hr className="gold-rule" />
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Quote saved." />
      {quotes.map((quote) => (
        <form action={saveTestimonial} className="paper" key={quote.id}>
          <input type="hidden" name="id" value={quote.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={quote.name} />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" defaultValue={quote.role} />
          </label>
          <label className="field">
            <span>Quote</span>
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label className="field">
            <span>Order</span>
            <input name="sortOrder" type="number" defaultValue={quote.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            <span>Published</span>
          </label>
          <button className="btn btn-ink" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {quotes.map((quote) => (
        <form action={deleteTestimonial} key={`del-${quote.id}`}>
          <input type="hidden" name="id" value={quote.id} />
          <button className="btn btn-danger" type="submit">
            Remove {quote.name}
          </button>
        </form>
      ))}
      <form action={saveTestimonial} className="paper">
        <h2>Add a quote</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Role</span>
          <input name="role" required />
        </label>
        <label className="field">
          <span>Quote</span>
          <textarea name="quote" required />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Published</span>
        </label>
        <button className="btn btn-ink" type="submit">
          Add quote
        </button>
      </form>
    </div>
  );
}
