"use client";

export const EMAIL_STORAGE_KEY = "ecom_email_v1";

export type EncryptedEmailPayloadV1 = {
  v: 1;
  iv: string; // base64
  cipherText: string; // base64
};

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToUint8(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  // WebCrypto’s typings are a bit strict about BufferSource types; the cast is safe here.
  const bytes = new Uint8Array(binary.length) as Uint8Array<ArrayBuffer>;
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function deriveAesKeyFromUid(uid: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const material = await crypto.subtle.digest("SHA-256", enc.encode(uid));
  return crypto.subtle.importKey("raw", material, "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function encryptEmailForUser(
  email: string,
  uid: string
): Promise<EncryptedEmailPayloadV1> {
  const key = await deriveAesKeyFromUid(uid);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plainBytes = new TextEncoder().encode(email);
  const cipherBuffer = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plainBytes);
  const cipherBytes = new Uint8Array(cipherBuffer);

  return {
    v: 1,
    iv: uint8ToBase64(iv),
    cipherText: uint8ToBase64(cipherBytes),
  };
}

export async function decryptEmailForUser(
  payload: EncryptedEmailPayloadV1,
  uid: string
): Promise<string | null> {
  try {
    const key = await deriveAesKeyFromUid(uid);
    const iv = base64ToUint8(payload.iv);
    const cipherBytes = base64ToUint8(payload.cipherText);
    const plainBuffer = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      cipherBytes
    );
    return new TextDecoder().decode(plainBuffer);
  } catch {
    return null;
  }
}

export function readEncryptedEmailFromLocalStorage(): EncryptedEmailPayloadV1 | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(EMAIL_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as EncryptedEmailPayloadV1;
  } catch {
    return null;
  }
}

export async function writeEncryptedEmailToLocalStorage(
  email: string,
  uid: string
): Promise<void> {
  const payload = await encryptEmailForUser(email, uid);
  window.localStorage.setItem(EMAIL_STORAGE_KEY, JSON.stringify(payload));
}

export function clearEncryptedEmailFromLocalStorage(): void {
  window.localStorage.removeItem(EMAIL_STORAGE_KEY);
}

