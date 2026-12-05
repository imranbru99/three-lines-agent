import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await readQuery(searchParams);
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Media</p>
        <h1>Register</h1>
        <hr className="gold-rule" />
        <p>Paths point at files already in the public folder. This desk does not upload.</p>
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Register saved." />
      {assets.map((asset) => (
        <form action={saveMedia} className="paper" key={asset.id}>
          <input type="hidden" name="id" value={asset.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={asset.name} />
          </label>
          <label className="field">
            <span>Path</span>
            <input name="path" defaultValue={asset.path} />
          </label>
          <label className="field">
            <span>MIME</span>
            <input name="mime" defaultValue={asset.mime} />
          </label>
          <label className="field">
            <span>Note</span>
            <textarea name="note" defaultValue={asset.note} />
          </label>
          <p className="muted small">Public file: {asset.path}</p>
          <button className="btn btn-ink" type="submit">
            Save row
          </button>
        </form>
      ))}
      {assets.map((asset) => (
        <form action={deleteMedia} key={`del-${asset.id}`}>
          <input type="hidden" name="id" value={asset.id} />
          <button className="btn btn-danger" type="submit">
            Remove {asset.name}
          </button>
        </form>
      ))}
      <form action={saveMedia} className="paper">
        <h2>Add a path</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Path</span>
          <input name="path" placeholder="/mark.svg" required />
        </label>
        <label className="field">
          <span>MIME</span>
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label className="field">
          <span>Note</span>
          <textarea name="note" />
        </label>
        <button className="btn btn-ink" type="submit">
          Add row
        </button>
      </form>
    </div>
  );
}
