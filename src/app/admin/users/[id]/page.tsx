import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { readQuery } from "@/lib/format";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.write");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  const admin = isAdmin(actor);
  return (
    <div className="narrow stack">
      <div>
        <p className="kicker">{user.role.name}</p>
        <h1>{user.name}</h1>
        <hr className="gold-rule" />
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Account saved." />
      <UserForm
        roles={roles}
        actorIsAdmin={admin}
        initial={{
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          roleId: user.roleId,
          active: user.active,
          notifyOnCount: user.notifyOnCount,
        }}
      />
      {admin ? (
        <form action={deleteUser} className="paper">
          <input type="hidden" name="id" value={user.id} />
          <p>Deleting an account removes that person’s days and filed counts. Staff cannot do this.</p>
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Delete {user.email}</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users.</p>
      )}
    </div>
  );
}
