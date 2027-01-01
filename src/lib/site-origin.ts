import "server-only";

function normalizePublicOrigin(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) return undefined;
    return parsed.origin;
  } catch {
    return undefined;
  }
}

const customOrigin = normalizePublicOrigin(process.env.NEXT_PUBLIC_SITE_URL);
const vercelProductionHost = process.env.VERCEL_ENV === "production"
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL
  : undefined;

export const siteOrigin = customOrigin ?? normalizePublicOrigin(
  vercelProductionHost ? `https://${vercelProductionHost}` : undefined,
);
