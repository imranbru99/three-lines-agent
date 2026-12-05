# Three Lines

Three Lines is a private day log. Each day is a sheet with line one, line two, and line three. A day is complete only when all three lines are non-empty after trimming. The `THREE_COUNT` job files how many complete days that member has in the current Monday-to-Sunday week. An incomplete day stays in the log and is not counted.

The seeded member has four complete days this week. The sentences are ordinary notes: a cellar bulb, a gate latch, an insurance letter, a library call. A fifth day this week has only two lines, about a late train and a book of stamps, and the third line is empty. After seed, the filed count is **4**.

Three Lines is a line log, not a mood treatment. It does not score a feeling. The page is cream, with one gold rule above the three numbered lines, and a dark/light toggle. The `countEnabled` flag must be on before `THREE_COUNT` will file a number.

Website: https://imrandev.bd

## Features

- **Three numbered lines.** Each day is a sheet with line one, line two, and line three. One gold rule sits above them.
- **Trim rule.** A day is complete only when every line is non-empty after trimming. Spaces alone are empty.
- **Week count.** THREE_COUNT files a whole number of complete days in the current week. The countEnabled flag turns filing on or off.
- **Incomplete days.** A day with one or two lines stays in the log. It is not counted.
- **CSV.** Download your days and your filed counts. The install export is limited to people allowed to see every log.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete users. Those refusals happen in server actions.
- **Journal.** Published posts explain the rule in plain sentences. Admins and staff can edit them.
- **Dark and light.** The toggle keeps the cream page or the ink page. The gold rule stays in both.

## Stack

Next.js 15 App Router, TypeScript, Tailwind, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs passwords, and an HS256 JWT in an httpOnly cookie. Middleware guards the desk, the admin, and the CSV routes. Roles are ADMIN, STAFF, and USER. Staff may edit days and run the job. Staff cannot edit roles or delete users; those server actions refuse anyone who is not an admin.

There is no Redis, no email delivery, no checkout, no file upload, and no live model.

## Setup

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Environment, already in `.env` for this install:

- `DATABASE_URL=file:./dev.db`
- `JWT_SECRET` of at least 32 characters
- `APP_URL=http://localhost:3000`

## Jobs

Saving a day queues `THREE_COUNT` for that member and week. Run the queue with:

```bash
npm run jobs
```

Or use **Run THREE_COUNT jobs** on the admin overview and on Admin → Jobs. When `countEnabled` is off, the job fails and does not write a number.

## Logins

- Admin: `admin@threelines.test` / `Admin12345!`
- Staff: `staff@threelines.test` / `Staff12345!`
- Member: `user@threelines.test` / `User12345!`

## CSV

Members download their days and week counts from the desk. Admins and staff with export permission can download every row.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
