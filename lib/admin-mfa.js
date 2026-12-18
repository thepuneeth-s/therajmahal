const COOKIE_NAME = "admin_mfa";
const SESSION_SECONDS = 8 * 60 * 60;

function getSecret() {
  const secret = process.env.ADMIN_OTP_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new Error("ADMIN_OTP_SECRET or SUPABASE_SERVICE_ROLE_KEY is required");
  return secret;
}

function encodeBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - base64.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function getHmacKey() {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createAdminMfaToken(userId) {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `${userId}.${expiresAt}`;
  const signature = await crypto.subtle.sign("HMAC", await getHmacKey(), new TextEncoder().encode(payload));
  return { token: `${payload}.${encodeBase64Url(new Uint8Array(signature))}`, maxAge: SESSION_SECONDS };
}

function readCookie(request) {
  const cookieValue = request.cookies?.get?.(COOKIE_NAME)?.value;
  if (cookieValue) return cookieValue;
  const headers = request.headers;
  const cookieHeader = headers?.get?.("cookie") || headers?.cookie || "";
  const encodedName = `${COOKIE_NAME}=`;
  const match = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(encodedName));
  return match ? decodeURIComponent(match.slice(encodedName.length)) : null;
}

export async function isAdminMfaVerified(request, userId) {
  try {
    const token = readCookie(request);
    if (!token) return false;
    const [tokenUserId, expiry, signature, ...rest] = token.split(".");
    if (rest.length || tokenUserId !== userId || !/^\d+$/.test(expiry) || Number(expiry) <= Date.now() / 1000) {
      return false;
    }
    const payload = `${tokenUserId}.${expiry}`;
    return crypto.subtle.verify(
      "HMAC",
      await getHmacKey(),
      decodeBase64Url(signature),
      new TextEncoder().encode(payload)
    );
  } catch {
    return false;
  }
}

export const ADMIN_MFA_COOKIE = COOKIE_NAME;
