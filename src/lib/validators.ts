export function cleanText(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function cleanLine(value: unknown, max = 240) {
  return cleanText(value, max);
}

export function cleanEmail(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: unknown) {
  const next = String(value ?? "");
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("\n")) {
    return "/dashboard";
  }
  return next;
}

export function dayReturn(value: unknown) {
  const text = String(value ?? "");
  if (text === "/admin/days" || text === "/days") return text;
  return "/days";
}
