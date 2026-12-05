import { getSettings } from "@/lib/settings";

export const metadata = { title: "Guide" };

export default async function GuidePage() {
  const brand = await getSettings();
  return (
    <article className="narrow prose">
      <p className="kicker">Guide</p>
      <h1>How to keep the sheet honest</h1>
      <hr className="gold-rule" />
      <p>Write short sentences. One idea per line is enough. The desk does not rewrite them.</p>
      <p>
        A day is complete only when line one, line two, and line three are all non-empty after trimming. If you stop at
        two, save anyway. The week page will say the day is not counted.
      </p>
      <p>
        THREE_COUNT files the number of complete days in the Monday-to-Sunday week. countEnabled is{" "}
        {brand.countEnabled ? "on" : "off"} on {brand.studioName}. When the flag is off, the job refuses to file a
        number. The desk does not invent one.
      </p>
      <p>
        Notices repeat the filed count if you leave them on under Preferences. They stay in the desk. Nothing is emailed.
      </p>
    </article>
  );
}
