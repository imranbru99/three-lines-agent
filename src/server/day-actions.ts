"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { isoDate, parseDay, todayStamp, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueThreeCount } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanLine, dayReturn } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshDays() {
  revalidatePath("/days");
  revalidatePath("/week");
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  revalidatePath("/admin/days");
  revalidatePath("/admin/counts");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/charts");
}

async function queueWeek(userId: string, loggedOn: Date, actorId: string) {
  await enqueueThreeCount(userId, isoDate(weekStartOf(loggedOn)), actorId);
}

export async function saveDay(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const loggedOn = parseDay(String(formData.get("loggedOn") || ""));
  const lineOne = cleanLine(formData.get("lineOne"));
  const lineTwo = cleanLine(formData.get("lineTwo"));
  const lineThree = cleanLine(formData.get("lineThree"));
  const returnTo = dayReturn(formData.get("returnTo"));
  const requestedUser = String(formData.get("userId") || actor.id);

  if (!loggedOn) return { error: "Choose a valid day." };
  const today = todayStamp();
  if (loggedOn.getTime() > today.getTime()) return { error: "A line sheet cannot be dated after today." };
  const earliest = new Date(today);
  earliest.setUTCFullYear(earliest.getUTCFullYear() - 2);
  if (loggedOn.getTime() < earliest.getTime()) return { error: "Choose a day within the last two years." };
  if (!lineOne && !lineTwo && !lineThree) {
    return { error: "Write at least one line. A sheet of three blank lines is not stored." };
  }

  const canAssign = can(actor, "days.write.all");
  const ownerId = canAssign ? requestedUser : actor.id;
  if (!canAssign && ownerId !== actor.id) return { error: "You can write your own days." };
  if (!canAssign && !can(actor, "days.write.own") && actor.role !== "ADMIN") redirect("/forbidden");
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner || !owner.active) return { error: "Choose an active member." };

  const duplicate = await prisma.dayLine.findFirst({
    where: { userId: ownerId, loggedOn, ...(id ? { NOT: { id } } : {}) },
  });
  if (duplicate) return { error: "That day already has a line sheet. Open it and edit the three lines." };

  if (id) {
    const existing = await prisma.dayLine.findUnique({ where: { id } });
    if (!existing) return { error: "That day is not in the log." };
    const owns = existing.userId === actor.id && (can(actor, "days.write.own") || actor.role === "ADMIN");
    if (!owns && !canAssign) redirect("/forbidden");
    const nextOwner = canAssign ? ownerId : existing.userId;
    await prisma.dayLine.update({
      where: { id },
      data: { loggedOn, lineOne, lineTwo, lineThree, userId: nextOwner },
    });
    await queueWeek(existing.userId, existing.loggedOn, actor.id);
    await queueWeek(nextOwner, loggedOn, actor.id);
    await writeAudit(actor.id, "day.update", "DayLine", id, `${isoDate(loggedOn)} lines saved.`);
    refreshDays();
    redirect(`${returnTo}/${id}?saved=1`);
  }

  const created = await prisma.dayLine.create({
    data: { userId: ownerId, loggedOn, lineOne, lineTwo, lineThree },
  });
  await queueWeek(ownerId, loggedOn, actor.id);
  await writeAudit(actor.id, "day.create", "DayLine", created.id, `${isoDate(loggedOn)} lines saved.`);
  refreshDays();
  redirect(`${returnTo}/${created.id}?saved=1`);
}

export async function deleteDay(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const returnTo = dayReturn(formData.get("returnTo"));
  if (formData.get("confirm") !== "on") redirect(`${returnTo}/${id}?error=confirm`);
  const existing = await prisma.dayLine.findUnique({ where: { id } });
  if (!existing) redirect(returnTo);
  const owns = existing.userId === actor.id;
  if (!owns && !can(actor, "days.write.all")) redirect("/forbidden");
  await prisma.dayLine.delete({ where: { id } });
  await queueWeek(existing.userId, existing.loggedOn, actor.id);
  await writeAudit(actor.id, "day.delete", "DayLine", id, `Removed the sheet for ${isoDate(existing.loggedOn)}.`);
  refreshDays();
  redirect(`${returnTo}?saved=1`);
}
