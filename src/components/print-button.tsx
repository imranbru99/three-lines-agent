"use client";

export function PrintButton({ label = "Print this sheet" }: { label?: string }) {
  return (
    <button className="btn btn-line no-print" type="button" onClick={() => window.print()}>
      {label}
    </button>
  );
}
