import { API_URL, useSession } from "../state/session";

export class ApiError extends Error {
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

/** The server took too long to wake up, or a proxy answered in its place: same as no answer. */
const AWAY = [502, 503, 504];

const OFFLINE = "Pas de connexion au serveur. Vérifie ta connexion et réessaie.";

function token() {
  const s = useSession.getState().session;
  if (!s) return null;
  return s.kind === "parent" ? s.accessToken : s.token;
}

async function request<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json", ...(init.headers as Record<string, string>) };
  const t = token();
  if (t) headers.Authorization = `Bearer ${t}`;
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch {
    throw new ApiError(0, OFFLINE);
  }
  let body: { error?: unknown; code?: string } = {};
  if (res.status !== 204) body = await res.json().catch(() => ({}));
  // Render waking up: wait and try again once, then say there is no answer. Our
  // own errors carry a message (« Cervelle a beaucoup de travail… »): those are shown.
  if (AWAY.includes(res.status) && typeof body.error !== "string") {
    if (retry && !path.includes("/revisions") && init.method !== "POST") {
      await new Promise((r) => setTimeout(r, 3000));
      return request<T>(path, init, false);
    }
    throw new ApiError(0, OFFLINE);
  }
  if (res.status === 401) {
    const s = useSession.getState().session;
    // Someone else signed in (or the token was renewed) while this call was on its way.
    if (retry && t && token() && token() !== t) return request<T>(path, init, false);
    if (s?.kind === "parent" && retry) {
      const renewed = await useSession.getState().refresh();
      if (renewed === "ok") return request<T>(path, init, false);
      // No network or a sleeping server is no reason to sign anyone out.
      if (renewed === "away") throw new ApiError(0, OFFLINE);
    }
    await useSession.getState().signOut();
    // The shared auth middleware answers in English ("Invalid or expired token"): never show that.
    const msg = typeof body.error === "string" && !/token/i.test(body.error) ? body.error : "Tu as été déconnecté. Reconnecte-toi pour continuer.";
    throw new ApiError(401, msg, body.code);
  }
  if (res.status === 204) return undefined as T;
  if (!res.ok) throw new ApiError(res.status, typeof body.error === "string" ? body.error : "Ça n'a pas marché. Réessaie dans un instant.", body.code);
  return body as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, data?: unknown) => request<T>(path, { method: "POST", body: data === undefined ? undefined : JSON.stringify(data) }),
  patch: <T>(path: string, data: unknown) => request<T>(path, { method: "PATCH", body: JSON.stringify(data) }),
  put: <T>(path: string, data: unknown) => request<T>(path, { method: "PUT", body: JSON.stringify(data) }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : "Ça n'a pas marché. Réessaie dans un instant.");
