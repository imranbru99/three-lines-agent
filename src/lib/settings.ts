import { prisma } from "@/lib/db";

export type Brand = {
  companyName: string;
  supportEmail: string;
  studioName: string;
  countEnabled: boolean;
};

export const FALLBACK_BRAND: Brand = {
  companyName: "Three Lines",
  supportEmail: "hello@threelines.test",
  studioName: "Quay Street ledger",
  countEnabled: false,
};

export async function getSettings(): Promise<Brand> {
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    companyName: map.companyName || FALLBACK_BRAND.companyName,
    supportEmail: map.supportEmail || FALLBACK_BRAND.supportEmail,
    studioName: map.studioName || FALLBACK_BRAND.studioName,
    countEnabled: map.countEnabled === "true",
  };
}

export async function publicBrand() {
  try {
    return await getSettings();
  } catch {
    return FALLBACK_BRAND;
  }
}
