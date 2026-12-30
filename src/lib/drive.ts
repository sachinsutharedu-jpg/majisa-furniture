import "server-only";
import { getSetting, setSetting } from "./store";

/**
 * Google Drive storage for uploaded photos (owner's personal Drive, via OAuth).
 * Scope `drive.file` = the website can only see/modify files it created itself,
 * never the rest of the owner's Drive.
 */
export const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
export const DRIVE_FOLDER_NAME = "Shree Majisa Website";

type DriveConn = { refreshToken: string; folderId: string; email: string };

export const googleConfigured = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
export const getDriveConn = () => getSetting<DriveConn>("google_drive");
export const disconnectDrive = () => setSetting("google_drive", null);
export const redirectUri = (origin: string) => `${origin}/api/admin/google/callback`;

export function authUrl(origin: string, state: string) {
  const p = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: redirectUri(origin),
    response_type: "code",
    scope: `${DRIVE_SCOPE} openid email`,
    access_type: "offline",
    prompt: "consent",
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${p}`;
}

async function tokenRequest(body: Record<string, string>) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!, ...body }),
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Google sign-in failed: ${json.error_description ?? json.error ?? res.status}`);
  return json as { access_token: string; expires_in: number; refresh_token?: string; id_token?: string };
}

let cached: { token: string; exp: number; rt: string } | null = null;

async function accessToken(): Promise<string> {
  const conn = await getDriveConn();
  if (!conn) throw new Error("Google Drive is not connected. Go to Admin → Dashboard → Connect Google Drive.");
  if (cached && cached.rt === conn.refreshToken && cached.exp > Date.now() + 60_000) return cached.token;
  const t = await tokenRequest({ grant_type: "refresh_token", refresh_token: conn.refreshToken });
  cached = { token: t.access_token, exp: Date.now() + t.expires_in * 1000, rt: conn.refreshToken };
  return cached.token;
}

/** OAuth callback: exchange the code, create the photos folder, remember the connection. */
export async function completeConnection(code: string, origin: string) {
  const t = await tokenRequest({ grant_type: "authorization_code", code, redirect_uri: redirectUri(origin) });
  if (!t.refresh_token) throw new Error("Google did not return offline access. Remove the app at myaccount.google.com/permissions and connect again.");

  let email = "";
  if (t.id_token) {
    try {
      email = JSON.parse(Buffer.from(t.id_token.split(".")[1], "base64url").toString()).email ?? "";
    } catch {}
  }

  const res = await fetch("https://www.googleapis.com/drive/v3/files?fields=id", {
    method: "POST",
    headers: { Authorization: `Bearer ${t.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ name: DRIVE_FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" }),
  });
  const folder = await res.json();
  if (!res.ok) throw new Error(`Could not create Drive folder: ${folder.error?.message ?? res.status}`);

  cached = null;
  await setSetting("google_drive", { refreshToken: t.refresh_token, folderId: folder.id, email } satisfies DriveConn);
}

export async function uploadToDrive(file: Blob, name: string, mime: string): Promise<string> {
  const conn = (await getDriveConn())!;
  const token = await accessToken();
  const boundary = `sm${crypto.randomUUID()}`;
  const meta = JSON.stringify({ name, parents: [conn.folderId] });
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n`,
    `--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
    await file.arrayBuffer(),
    `\r\n--${boundary}--`,
  ]);
  const res = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": `multipart/related; boundary=${boundary}` },
    body,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Drive upload failed: ${json.error?.message ?? res.status}`);
  return json.id as string;
}

export async function fetchDriveFile(id: string) {
  const token = await accessToken();
  return fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
}

const DRIVE_SRC = /^\/api\/images\/([A-Za-z0-9_-]{10,})$/;
export const driveIdFromSrc = (src: string) => src.match(DRIVE_SRC)?.[1] ?? null;

/** Move removed photos to the Drive trash (best effort; owner can restore from Trash for 30 days). */
export async function trashRemovedImages(before: string[], after: string[]) {
  const keep = new Set(after);
  const ids = before.filter((s) => !keep.has(s)).map(driveIdFromSrc).filter((x): x is string => !!x);
  if (!ids.length || !(await getDriveConn())) return;
  try {
    const token = await accessToken();
    await Promise.all(
      ids.map((id) =>
        fetch(`https://www.googleapis.com/drive/v3/files/${id}`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({ trashed: true }),
        }),
      ),
    );
  } catch (e) {
    console.error("[drive] trash failed", e);
  }
}
