import { ApiError } from "./client";

// Render's free server sleeps after a quiet while. The first call after a nap
// can fail outright (no answer at all) while it wakes up, which takes up to
// about a minute. So a read that got no answer tries again, waiting longer each
// time, before the screen shows "Pas de connexion au serveur".
// Other errors (the server answered "no") are tried again only once.
const WAKE_DELAYS = [3000, 8000, 15000, 25000];

const noAnswer = (e: unknown) => e instanceof ApiError && e.status === 0;

export function shouldRetry(failureCount: number, error: unknown): boolean {
  return noAnswer(error) ? failureCount < WAKE_DELAYS.length : failureCount < 1;
}

/** For a screen where an error is an answer (« déjà joué »): only a sleeping server is asked again. */
export const retryIfAsleep = (failureCount: number, error: unknown) => noAnswer(error) && shouldRetry(failureCount, error);

export function retryDelay(failureCount: number, error: unknown): number {
  if (!noAnswer(error)) return 1000;
  return WAKE_DELAYS[Math.min(failureCount, WAKE_DELAYS.length - 1)];
}
