import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { isCompleteDay } from "@/lib/lines";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const scope = new URL(request.url).searchParams.get("scope");
  const all = scope === "all";
  if (all && !can(user, "export.days")) return new NextResponse("Export is closed.", { status: 403 });
  const rows = await prisma.dayLine.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true },
    orderBy: { loggedOn: "asc" },
  });
  const headers = all
    ? ["member", "email", "logged_on", "line_one", "line_two", "line_three", "complete"]
    : ["logged_on", "line_one", "line_two", "line_three", "complete"];
  const body = rows.map((row) => {
    const complete = isCompleteDay(row.lineOne, row.lineTwo, row.lineThree) ? "yes" : "no";
    const base = [isoDate(row.loggedOn), row.lineOne, row.lineTwo, row.lineThree, complete];
    return all ? [row.user.name, row.user.email, ...base] : base;
  });
  return new NextResponse(toCsv(headers, body), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="three-lines-days.csv"',
    },
  });
}
