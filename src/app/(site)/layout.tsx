import { SiteFooter, SiteHeader } from "@/components/shells";
import { getSettings } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([getSessionUser(), getSettings()]);
  return (
    <div className="site-shell">
      <SiteHeader user={user} />
      <div className="site-main">
        <main id="main">{children}</main>
      </div>
      <SiteFooter supportEmail={brand.supportEmail} />
    </div>
  );
}
