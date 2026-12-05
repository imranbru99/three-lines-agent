import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await readQuery(searchParams);
  const brand = await getSettings();
  return (
    <div className="narrow">
      <p className="kicker">Settings</p>
      <h1>Install</h1>
      <hr className="gold-rule" />
      <Flash saved={query.saved} error={query.error} savedText="Settings saved." />
      <form action={saveSettings} className="paper">
        <p>countEnabled allows THREE_COUNT to file a whole number. Turn it off and the job fails closed.</p>
        <label className="field">
          <span>Company name</span>
          <input name="companyName" defaultValue={brand.companyName} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={brand.supportEmail} />
        </label>
        <label className="field">
          <span>Studio name</span>
          <input name="studioName" defaultValue={brand.studioName} />
        </label>
        <label className="check">
          <input type="checkbox" name="countEnabled" defaultChecked={brand.countEnabled} />
          <span>countEnabled — file week counts</span>
        </label>
        <button className="btn btn-ink" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
