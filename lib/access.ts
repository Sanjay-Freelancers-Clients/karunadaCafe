export const ACCESS_COOKIE = "kc_access";
export const PLAY_UNMUTED_KEY = "kc_play_unmuted";

/** Stable token stored in the cookie after a successful unlock. */
export async function accessToken(code: string): Promise<string> {
  const data = new TextEncoder().encode(code.trim());
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
export const INTRO_KEY = "kc_intro";
