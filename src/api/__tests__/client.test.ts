const mockState = {
  session: null as null | { kind: string; accessToken?: string; token?: string },
  refresh: jest.fn(),
  signOut: jest.fn(async () => {}),
};
jest.mock("../../state/session", () => ({ API_URL: "", useSession: { getState: () => mockState } }));
jest.mock("../../lib/offline", () => ({ isNetworkError: (e: { status?: number }) => e.status === 0, queueOffline: jest.fn() }));
jest.mock("../hooks", () => ({ learnerPath: (l: string) => `/cervelle/learners/${l}` }));

import { api } from "../client";
import { saveFocus } from "../../lib/focus";
import { queueOffline } from "../../lib/offline";

const reply = (status: number, body?: unknown) => ({ status, ok: status < 300, json: async () => (body === undefined ? Promise.reject(new Error("html")) : body) });
const fetchMock = jest.fn();
const statusOf = (p: Promise<unknown>) => p.then(() => 200, (e) => e.status);

beforeEach(() => {
  jest.clearAllMocks();
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as never;
  mockState.session = { kind: "parent", accessToken: "old" };
});

test("a sleeping server counts as no network, but our own 503 is shown", async () => {
  fetchMock.mockResolvedValueOnce(reply(503));
  expect(await statusOf(api.post("/x", {}))).toBe(0);
  fetchMock.mockResolvedValueOnce(reply(503, { error: "Préviens tes parents." }));
  await expect(api.post("/x", {})).rejects.toMatchObject({ status: 503, message: "Préviens tes parents." });
});

test("a parent stays signed in when the renewal gets no answer, and leaves only when refused", async () => {
  fetchMock.mockResolvedValue(reply(401, {}));
  mockState.refresh.mockResolvedValueOnce("away");
  expect(await statusOf(api.get("/x"))).toBe(0);
  expect(mockState.signOut).not.toHaveBeenCalled();
  mockState.refresh.mockResolvedValueOnce("refused");
  expect(await statusOf(api.get("/x"))).toBe(401);
  expect(mockState.signOut).toHaveBeenCalledTimes(1);
});

test("an answer meant for the previous token is asked again", async () => {
  fetchMock.mockImplementationOnce(async () => {
    mockState.session = { kind: "parent", accessToken: "new" };
    return reply(401, {});
  });
  fetchMock.mockResolvedValueOnce(reply(200, { ok: 1 }));
  expect(await api.get("/x")).toEqual({ ok: 1 });
  expect(fetchMock.mock.calls[1][1].headers.Authorization).toBe("Bearer new");
  expect(mockState.refresh).not.toHaveBeenCalled();
});

test("a timer session is never lost", async () => {
  const body = { seconds: 1500, label: "Maths", revisionId: null, todoId: "t1" };
  fetchMock.mockRejectedValueOnce(new Error("no network"));
  expect(await saveFocus("me", body)).toBeNull();
  expect(queueOffline).toHaveBeenCalledWith("/cervelle/learners/me/focus", body);
  // The task was deleted meanwhile: the time counts without it.
  fetchMock.mockResolvedValueOnce(reply(404, { error: "Cette tâche n'existe plus." })).mockResolvedValueOnce(reply(201, { coins: 5 }));
  expect(await saveFocus("me", body)).toEqual({ coins: 5 });
  expect(JSON.parse(fetchMock.mock.calls[2][1].body)).toMatchObject({ todoId: null, label: "Maths" });
});
