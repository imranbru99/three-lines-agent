import { isoDate, parseDay, weekEnd, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";

export function isCompleteDay(lineOne: string, lineTwo: string, lineThree: string) {
  return lineOne.trim().length > 0 && lineTwo.trim().length > 0 && lineThree.trim().length > 0;
}

export function filledLineCount(lineOne: string, lineTwo: string, lineThree: string) {
  return [lineOne, lineTwo, lineThree].filter((line) => line.trim().length > 0).length;
}

export function parseCountPayload(payload: string) {
  let data: { userId?: string; weekStart?: string };
  try {
    data = JSON.parse(payload) as { userId?: string; weekStart?: string };
  } catch {
    throw new Error("THREE_COUNT payload is not valid JSON.");
  }
  if (!data.userId || !data.weekStart) throw new Error("THREE_COUNT payload needs a member and a week start.");
  const week = parseDay(data.weekStart);
  if (!week) throw new Error("Week start must be YYYY-MM-DD.");
  const start = weekStartOf(week);
  if (isoDate(start) !== data.weekStart) throw new Error("Week start must be a Monday.");
  return { userId: data.userId, weekStart: start };
}

export async function countCompleteDays(userId: string, weekStart: Date) {
  const rows = await prisma.dayLine.findMany({
    where: {
      userId,
      loggedOn: { gte: weekStart, lt: weekEnd(weekStart) },
    },
    select: { lineOne: true, lineTwo: true, lineThree: true },
  });
  return rows.filter((row) => isCompleteDay(row.lineOne, row.lineTwo, row.lineThree)).length;
}

export async function fileWeekCount(userId: string, weekStart: Date) {
  const flag = await prisma.setting.findUnique({ where: { key: "countEnabled" } });
  if (flag?.value !== "true") {
    throw new Error("countEnabled is off, so THREE_COUNT did not file a number.");
  }

  const member = await prisma.user.findUnique({ where: { id: userId } });
  if (!member) throw new Error("Member not found.");

  const count = await countCompleteDays(userId, weekStart);
  if (!Number.isInteger(count) || count < 0) {
    throw new Error("THREE_COUNT must file a whole number.");
  }

  const previous = await prisma.weekCount.findUnique({
    where: { userId_weekStart: { userId, weekStart } },
  });
  await prisma.weekCount.upsert({
    where: { userId_weekStart: { userId, weekStart } },
    update: { count, filedAt: new Date() },
    create: { userId, weekStart, count },
  });

  if (member.notifyOnCount && previous?.count !== count) {
    await prisma.notification.create({
      data: {
        userId,
        title: "Week count filed",
        body: `Week of ${isoDate(weekStart)}: ${count} complete days. A day with a blank line is not included.`,
      },
    });
  }

  return String(count);
}

export async function currentWeek(userId: string, now = new Date()) {
  const start = weekStartOf(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0)));
  const row = await prisma.weekCount.findUnique({
    where: { userId_weekStart: { userId, weekStart: start } },
  });
  const live = await countCompleteDays(userId, start);
  return { start, filed: row?.count ?? null, filedAt: row?.filedAt ?? null, live };
}
