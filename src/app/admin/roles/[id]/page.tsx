import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await readQuery(searchParams);
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <div className="narrow">
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} error={query.error} savedText="Role saved." />
      {admin ? (
        <form action={saveRole} className="paper">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required />
          </label>
          {permissions.map((permission) => (
            <label className="check" key={permission.id}>
              <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
              <span>
                {permission.key}
                <span className="muted"> — {permission.description}</span>
              </span>
            </label>
          ))}
          <button className="btn btn-ink" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="paper">
          <p>Staff cannot edit roles. The permissions below are shown so you can see the boundary.</p>
          <ul>
            {permissions
              .filter((permission) => held.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>{permission.key}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
