import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Keyboard access, a skip link, visible focus, and a dark and light toggle on every public and desk page.",
};

export default function AccessPage() {
  return (
    <article className="wrap narrow prose">
      <p className="kicker">Access</p>
      <h1>Reading the sheet</h1>
      <hr className="gold-rule" />
      <p>
        A skip link moves to the main content. Focus is a gold outline. The three lines are an ordered list with
        visible numbers, so a blank line is announced as empty rather than disappearing. Buttons and fields use the
        same type as the page.
      </p>
      <p>
        The dark and light toggle is in the public header and on the desk. It stores the choice in this browser. Print
        hides the navigation and keeps the gold rule and the three lines.
      </p>
      <p>
        If a control is closed to your role, the server sends you to the forbidden page instead of pretending the
        action worked.
      </p>
    </article>
  );
}
