import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatStamp, readQuery } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="narrow prose">
      <p className="kicker">{job.type}</p>
      <h1>{job.status}</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Job queued." />
      <p>Created {formatStamp(job.createdAt)} by {job.createdBy?.email || "the system"}.</p>
      <p>Attempts: {job.attempts}</p>
      <p>Result: {job.result || "—"}</p>
      <p>Last error: {job.lastError || "—"}</p>
      <pre className="paper">{job.payload}</pre>
      <p>
        <Link href="/admin/jobs">Back to the queue</Link>
      </p>
    </article>
  );
}
