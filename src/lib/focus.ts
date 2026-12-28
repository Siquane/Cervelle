import { api, ApiError } from "../api/client";
import type { FocusResult } from "../api/types";
import { learnerPath } from "../api/hooks";
import { isNetworkError, queueOffline } from "./offline";

export interface FocusBody {
  seconds: number;
  label: string;
  revisionId: string | null;
  todoId: string | null;
}

/**
 * Saves a timer session: work done is never lost. Without network it waits in
 * the outbox (null is returned); if the task or lesson was deleted meanwhile,
 * the time counts without it.
 */
export async function saveFocus(lid: string, body: FocusBody): Promise<FocusResult | null> {
  const path = `${learnerPath(lid)}/focus`;
  const seconds = Math.min(4 * 3600, body.seconds);
  try {
    return await api.post<FocusResult>(path, { ...body, seconds });
  } catch (e) {
    if (isNetworkError(e)) {
      queueOffline(path, { ...body, seconds });
      return null;
    }
    if (e instanceof ApiError && e.status === 404 && (body.revisionId || body.todoId)) return saveFocus(lid, { ...body, revisionId: null, todoId: null });
    throw e;
  }
}
