export const PERMISSIONS = [
  {
    key: "days.read.own",
    name: "Read own days",
    description: "View the signed-in member's line sheets and the filed week count.",
  },
  {
    key: "days.write.own",
    name: "Write own days",
    description: "Add and edit the signed-in member's three lines for a calendar day.",
  },
  {
    key: "days.read.all",
    name: "Read every day",
    description: "View line sheets and week counts for every person on this install.",
  },
  {
    key: "days.write.all",
    name: "Edit every day",
    description: "Add, update, and remove line sheets for any member.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Staff cannot edit roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. Admins only. Staff cannot delete users.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot edit roles.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the THREE_COUNT queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due THREE_COUNT jobs and enqueue a member week.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the countEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.days",
    name: "Export every log",
    description: "Download a CSV of every person's days and week counts.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["days.read.own", "days.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
