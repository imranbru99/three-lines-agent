import { requirePermission } from "@/server/session";

export const metadata = { title: "Install CSV" };

export default async function AdminExportPage() {
  await requirePermission("export.days");
  return (
    <div className="narrow prose">
      <p className="kicker">CSV</p>
      <h1>Every row</h1>
      <hr className="gold-rule" />
      <p>These downloads include every member. A member’s own export, from the desk, does not.</p>
      <p className="cluster">
        <a className="btn btn-ink" href="/api/days/export?scope=all">
          All days
        </a>
        <a className="btn btn-line" href="/api/counts/export?scope=all">
          All week counts
        </a>
      </p>
    </div>
  );
}
