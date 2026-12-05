import Link from "next/link";
import { isCompleteDay } from "@/lib/lines";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="logo" style={light ? { color: "#f6f1e6" } : undefined}>
      <span>Three Lines</span>
      <span className="logo-rule" aria-hidden="true" />
    </Link>
  );
}

export function LineSheet({
  kicker,
  title,
  lineOne,
  lineTwo,
  lineThree,
}: {
  kicker: string;
  title?: string;
  lineOne: string;
  lineTwo: string;
  lineThree: string;
}) {
  const lines = [lineOne, lineTwo, lineThree];
  const complete = isCompleteDay(lineOne, lineTwo, lineThree);
  return (
    <article className="sheet">
      <p className="kicker">{kicker}</p>
      {title ? <h2>{title}</h2> : null}
      <hr className="gold-rule" />
      <ol className="three">
        {lines.map((line, index) => {
          const text = line.trim();
          return (
            <li key={index}>
              <span className="num">{index + 1}</span>
              {text ? <span>{text}</span> : <span className="blank">Empty after trim</span>}
            </li>
          );
        })}
      </ol>
      <p className="small" style={{ marginBottom: 0 }}>
        <span className={complete ? "pill pill-ok" : "pill pill-warn"}>{complete ? "Complete day" : "Incomplete"}</span>
      </p>
    </article>
  );
}

export function BoundaryNote({ text }: { text: string }) {
  return <p className="boundary">{text}</p>;
}
