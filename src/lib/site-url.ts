/** Canonical site URL for auth redirects (must match Supabase URL config). */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  return "http://localhost:3000";
}
