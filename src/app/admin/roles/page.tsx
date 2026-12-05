import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div>
      <p className="kicker">Roles</p>
      <h1>ADMIN, STAFF, and USER</h1>
      <hr className="gold-rule" />
      <p>Staff cannot edit roles. The server action refuses anyone who is not an admin.</p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                  <div className="muted small">{role.description}</div>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
