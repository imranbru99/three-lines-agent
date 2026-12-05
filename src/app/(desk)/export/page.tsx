export const metadata = { title: "CSV" };

export default function ExportPage() {
  return (
    <div className="narrow prose">
      <p className="kicker">CSV</p>
      <h1>Download your log</h1>
      <hr className="gold-rule" />
      <p>The day file lists the date, the three lines, and whether the day is complete. The count file lists each filed week.</p>
      <p className="cluster">
        <a className="btn btn-ink" href="/api/days/export">
          Download days
        </a>
        <a className="btn btn-line" href="/api/counts/export">
          Download week counts
        </a>
      </p>
    </div>
  );
}
