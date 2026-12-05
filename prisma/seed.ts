import bcrypt from "bcryptjs";
import { addDays, isoDate, todayStamp, weekStartOf } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { processDueJobs } from "../src/lib/jobs";
import { filledLineCount, isCompleteDay } from "../src/lib/lines";
import { SEED_DAYS } from "../src/lib/copy";
import { JOURNAL } from "../src/lib/journal";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

async function main() {
  await prisma.weekCount.deleteMany();
  await prisma.dayLine.deleteMany();
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  if (isCompleteDay("The latch stuck.", "I oiled it.", "   ")) {
    throw new Error("A whitespace third line must not count as complete.");
  }
  if (!isCompleteDay(SEED_DAYS[0].lines[0], SEED_DAYS[0].lines[1], SEED_DAYS[0].lines[2])) {
    throw new Error("A seeded complete day must pass the trim rule.");
  }

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Three Lines install, including roles, account deletion, countEnabled, and the ledger.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Ledger desk. Staff may edit days and run THREE_COUNT. Staff cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Member desk. Write three lines for a day and read the week count filed for you.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not receive users.delete or roles.write.");
  }
  if (!staffKeys.has("days.write.all") || !staffKeys.has("jobs.process")) {
    throw new Error("Staff must be able to edit days and run THREE_COUNT.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@threelines.test",
      passwordHash: adminHash,
      name: "Maren Holt",
      phone: "0117 000 410",
      address: "18 Quay Street, Bristol",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@threelines.test",
      passwordHash: staffHash,
      name: "Jules Adeyemi",
      phone: "0117 000 414",
      address: "18 Quay Street, Bristol",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@threelines.test",
      passwordHash: userHash,
      name: "Nia Calder",
      phone: "0117 000 418",
      address: "6 King Street, Bristol",
      roleId: userRole.id,
      notifyOnCount: true,
    },
  });

  const start = weekStartOf(todayStamp());
  for (const day of SEED_DAYS) {
    const [lineOne, lineTwo, lineThree] = day.lines;
    await prisma.dayLine.create({
      data: {
        userId: member.id,
        loggedOn: addDays(start, day.offset),
        lineOne,
        lineTwo,
        lineThree,
      },
    });
  }

  const rows = await prisma.dayLine.findMany({
    where: { userId: member.id, loggedOn: { gte: start, lt: addDays(start, 7) } },
  });
  const complete = rows.filter((row) => isCompleteDay(row.lineOne, row.lineTwo, row.lineThree));
  const incomplete = rows.filter((row) => !isCompleteDay(row.lineOne, row.lineTwo, row.lineThree));
  if (complete.length !== 4) {
    throw new Error(`Expected 4 complete days this week, found ${complete.length}.`);
  }
  if (incomplete.length !== 1 || filledLineCount(incomplete[0].lineOne, incomplete[0].lineTwo, incomplete[0].lineThree) !== 2) {
    throw new Error("Expected one day this week with only two lines.");
  }

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Three Lines" },
      { key: "supportEmail", value: "hello@threelines.test" },
      { key: "studioName", value: "Quay Street ledger" },
      { key: "countEnabled", value: "true" },
    ],
  });

  await prisma.job.create({
    data: {
      type: "THREE_COUNT",
      payload: JSON.stringify({ userId: member.id, weekStart: isoDate(start) }),
      status: "pending",
      createdById: admin.id,
    },
  });
  const summary = await processDueJobs();
  if (summary.failed || summary.completed < 1) {
    throw new Error("Seed THREE_COUNT job did not complete.");
  }

  const filed = await prisma.weekCount.findUnique({
    where: { userId_weekStart: { userId: member.id, weekStart: start } },
  });
  if (filed?.count !== 4) {
    throw new Error(`Expected the filed count to be 4, found ${filed?.count ?? "none"}.`);
  }
  const job = await prisma.job.findFirst({
    where: { type: "THREE_COUNT", status: "completed" },
    orderBy: { createdAt: "desc" },
  });
  if (job?.result !== "4") {
    throw new Error(`THREE_COUNT result was ${job?.result ?? "missing"}, expected 4.`);
  }

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Gold rule",
        path: "/gold-rule.svg",
        mime: "image/svg+xml",
        note: "The single gold rule drawn above the three numbered lines. Registered here. Files are not uploaded through the desk.",
      },
      {
        name: "Ledger mark",
        path: "/mark.svg",
        mime: "image/svg+xml",
        note: "Cream square, one gold rule, three short strokes. Used on the public site.",
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Idris Hale",
        role: "Keeps the paper twin",
        quote: "Friday stopped after two lines. The filed count stayed at four. The desk did not ask how the day felt.",
        sortOrder: 1,
      },
      {
        name: "Noor Elamin",
        role: "Writes after the shop closes",
        quote: "Three short sentences, then I stop. A blank third line stays in the log and stays out of the week number.",
        sortOrder: 2,
      },
      {
        name: "Samir Cole",
        role: "Reads the rule once",
        quote: "The gold line is a mark on the page. The number underneath it is how many days actually had three lines.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Single ledger",
        price: "£0",
        period: "to start",
        description: "Your own days, the completeness rule, and a CSV of the lines you wrote.",
        features: "Three lines a day\nComplete or incomplete\nCSV of your rows",
        sortOrder: 1,
      },
      {
        name: "Week file",
        price: "£8",
        period: "per month",
        description: "The same desk, with the filed week count, the calendar, and a notice when THREE_COUNT runs.",
        features: "Filed week count\nCalendar\nIn-desk notices",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "House desk",
        price: "£22",
        period: "per month",
        description: "Staff seats for the ledger and the job button. Prices are listed for planning. This install does not take payment.",
        features: "Staff may edit days\nTHREE_COUNT button\nInstall CSV",
        sortOrder: 3,
      },
    ],
  });

  for (const post of JOURNAL) {
    await prisma.blogPost.create({
      data: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        authorName: post.authorName,
        published: true,
      },
    });
  }

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed",
      entity: "WeekCount",
      entityId: member.id,
      detail: "Seeded 4 complete days, 1 two-line day, and a filed count of 4.",
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
