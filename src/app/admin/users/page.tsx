import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "People" };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("users.read");
  const query = await readQuery(searchParams);
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <div>
      <div className="split">
        <div>
          <p className="kicker">People</p>
          <h1>Accounts</h1>
        </div>
        <Link className="btn btn-ink" href="/admin/users/new">
          New account
        </Link>
      </div>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Account removed." />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <Link href={`/admin/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
