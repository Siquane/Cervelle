import { Platform } from "react-native";
import { Directory, File, Paths } from "expo-file-system";
import { create } from "zustand";
import { ApiError } from "../api/client";

// Fiches hors ligne : what the child needs to revise without network is kept
// in files on the phone (the home screen, the revision list, each sheet and
// its memory cards). A request that fails for lack of network falls back to
// that copy. Answers and sessions done offline wait in an outbox and are sent
// when the network is back. Nothing is kept on the web.

const supported = Platform.OS !== "web";

/** True while the screens show the phone's copy instead of the server's. */
export const useOffline = create<{ offline: boolean; set: (v: boolean) => void }>((set) => ({ offline: false, set: (offline) => set({ offline }) }));

function dir(): Directory {
  const d = new Directory(Paths.document, "offline");
  if (!d.exists) d.create({ intermediates: true, idempotent: true });
  return d;
}
const fileOf = (key: string) => new File(dir(), `${key.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`);

export function saveOffline(key: string, data: unknown) {
  if (!supported) return;
  try {
    fileOf(key).write(JSON.stringify(data));
  } catch {
    // A full disk must not break the screen.
  }
}

export function readOffline<T>(key: string): T | null {
  if (!supported) return null;
  try {
    const f = fileOf(key);
    return f.exists ? (JSON.parse(f.textSync()) as T) : null;
  } catch {
    return null;
  }
}

/** Drops a kept copy (the revision was prepared again): it is fetched afresh next time. */
export function forgetOffline(key: string) {
  if (!supported) return;
  try {
    const f = fileOf(key);
    if (f.exists) f.delete();
  } catch {
    // Nothing kept, nothing to do.
  }
}

/** The phone changes hands: nothing of the previous child may stay (or be sent) under the next one's name. */
export function clearOffline() {
  useOffline.getState().set(false);
  try {
    if (supported) return dir().delete();
    for (const k of Object.keys(globalThis.localStorage ?? {})) if (k.startsWith("cervelle.quiz-progress")) globalThis.localStorage.removeItem(k);
  } catch {
    // Nothing kept, nothing to do.
  }
}

export const hasOffline = (key: string) => supported && (() => { try { return fileOf(key).exists; } catch { return false; } })();

export const isNetworkError = (e: unknown) => e instanceof ApiError && e.status === 0;

/** Fetches and keeps a copy; without network, returns the copy if there is one. */
export async function withOffline<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  try {
    const value = await fetcher();
    saveOffline(key, value);
    if (useOffline.getState().offline) useOffline.getState().set(false);
    return value;
  } catch (e) {
    if (isNetworkError(e)) {
      const copy = readOffline<T>(key);
      if (copy !== null) {
        useOffline.getState().set(true);
        return copy;
      }
    }
    throw e;
  }
}

// ─── Outbox: what was done offline, sent later ────────────────────────────

interface Pending {
  path: string;
  body: unknown;
}
const OUTBOX = "outbox";

export function queueOffline(path: string, body: unknown) {
  const list = readOffline<Pending[]>(OUTBOX) ?? [];
  list.push({ path, body });
  saveOffline(OUTBOX, list.slice(-500));
}

/** The server read it and said no for good (question deleted…): sending it again would change nothing. */
const isRefused = (e: unknown) => e instanceof ApiError && e.status >= 400 && e.status < 500 && ![401, 408, 429].includes(e.status);

let flushing = false;
/** Sends what waits in the outbox, in order. Drops what the server refuses; anything else (no network, server in trouble) waits. */
export async function flushOutbox(post: (path: string, body: unknown) => Promise<unknown>) {
  if (!supported || flushing) return;
  flushing = true;
  try {
    for (;;) {
      const first = readOffline<Pending[]>(OUTBOX)?.[0];
      if (!first) break;
      try {
        await post(first.path, first.body);
      } catch (e) {
        if (!isRefused(e)) break;
      }
      // Read again: something may have joined the queue (or it was emptied) while this one was being sent.
      const now = readOffline<Pending[]>(OUTBOX) ?? [];
      if (JSON.stringify(now[0]) !== JSON.stringify(first)) break;
      saveOffline(OUTBOX, now.slice(1));
    }
  } finally {
    flushing = false;
  }
}

// Petites choses gardées partout, navigateur compris (un quiz commencé) :
// localStorage sur le web, un fichier sur le téléphone.
export function saveLocal(key: string, data: unknown) {
  if (supported) return saveOffline(key, data);
  try {
    globalThis.localStorage?.setItem(`cervelle.${key}`, JSON.stringify(data));
  } catch {
    // Stockage plein ou bloqué : tant pis pour la reprise.
  }
}

export function readLocal<T>(key: string): T | null {
  if (supported) return readOffline<T>(key);
  try {
    const v = globalThis.localStorage?.getItem(`cervelle.${key}`);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
}

export function forgetLocal(key: string) {
  if (supported) return forgetOffline(key);
  try {
    globalThis.localStorage?.removeItem(`cervelle.${key}`);
  } catch {
    // Rien à oublier.
  }
}
