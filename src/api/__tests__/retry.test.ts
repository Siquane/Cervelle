import { ApiError } from "../client";
import { retryDelay, shouldRetry } from "../retry";

jest.mock("../../state/session", () => ({ API_URL: "", useSession: { getState: () => ({ session: null }) } }));

const offline = new ApiError(0, "Pas de connexion au serveur.");
const refused = new ApiError(500, "Ça n'a pas marché.");

test("no answer: tries again while the server wakes up (about 50 s)", () => {
  expect([0, 1, 2, 3, 4].map((n) => shouldRetry(n, offline))).toEqual([true, true, true, true, false]);
  expect([0, 1, 2, 3].map((n) => retryDelay(n, offline))).toEqual([3000, 8000, 15000, 25000]);
});

test("server answered with an error: one more try only", () => {
  expect(shouldRetry(0, refused)).toBe(true);
  expect(shouldRetry(1, refused)).toBe(false);
  expect(retryDelay(0, refused)).toBe(1000);
});
