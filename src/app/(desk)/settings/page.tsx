import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { updatePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  return (
    <div className="narrow">
      <p className="kicker">Preferences</p>
      <h1>Notices on this desk</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} savedText="Preferences saved." />
      <form action={updatePreferences} className="paper">
        <label className="check">
          <input type="checkbox" name="notifyOnCount" defaultChecked={user.notifyOnCount} />
          <span>Leave a notice when THREE_COUNT files a new number</span>
        </label>
        <button className="btn btn-ink" type="submit">
          Save preferences
        </button>
      </form>
    </div>
  );
}
