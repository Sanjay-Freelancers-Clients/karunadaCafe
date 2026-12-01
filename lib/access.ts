export const ACCESS_COOKIE = "kc_access";
export const INTRO_KEY = "kc_intro";
/** The brand intro shows on a first visit, then again only after this many days. */
export const INTRO_EVERY_DAYS = 7;

/** Stable token stored in the cookie after a successful unlock. */
export async function accessToken(code: string): Promise<string> {
  const data = new TextEncoder().encode(code.trim());
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
