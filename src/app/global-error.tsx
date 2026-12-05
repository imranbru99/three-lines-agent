"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif", background: "#f6f1e6", color: "#2a2418" }}>
        <main id="main" style={{ maxWidth: 640, margin: "0 auto", padding: "3rem 1rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase", color: "#6e6456" }}>Three Lines</p>
          <h1>The ledger could not finish this page</h1>
          <hr style={{ width: 120, height: 2, background: "#b0893e", border: 0, margin: "1rem 0" }} />
          <p>The app failed before the desk could draw. Try again. This screen does not change your week count.</p>
          <button type="button" onClick={() => reset()} style={{ borderRadius: 999, padding: "0.5rem 1rem", background: "#2a2418", color: "#f6f1e6", border: 0 }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
