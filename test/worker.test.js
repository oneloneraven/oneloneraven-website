import { afterEach, expect, test, vi } from "vitest";
import worker from "../src/worker.js";

afterEach(() => vi.restoreAllMocks());

const env = { APP_ENV: "test", RELEASE_VERSION: "v1.2.3", ASSETS: { fetch: async () => new Response("asset") } };

test("health reports the environment and release", async () => {
  const response = await worker.fetch(new Request("https://example.test/api/health"), env);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(response.headers.get("Content-Security-Policy")).toBe("default-src 'none'; frame-ancestors 'none'");
  expect(await response.json()).toEqual({ ok: true, environment: "test", version: "v1.2.3" });
});

test("everything else is served from static assets", async () => {
  const response = await worker.fetch(new Request("https://example.test/"), env);
  expect(await response.text()).toBe("asset");
});

test("each request is logged and measured by its route template, never its path", async () => {
  const logged = vi.spyOn(console, "log").mockImplementation(() => {});
  const REQUESTS = { writeDataPoint: vi.fn() };
  for (const path of ["/api/health", "/some-page/?q=secret"]) {
    await worker.fetch(new Request(`https://oneloneraven.com${path}`), { ...env, REQUESTS });
  }
  const routes = ["/api/health", "other"];
  const lines = logged.mock.calls.map(([line]) => JSON.parse(line));
  expect(lines.map(line => line.route)).toEqual(routes);
  const points = REQUESTS.writeDataPoint.mock.calls.map(([point]) => point);
  expect(points.map(point => point.blobs[0])).toEqual(routes);
  expect(JSON.stringify([lines, points])).not.toMatch(/some-page|secret/);
});

test("an uncaught error is answered with a reference, and its message isn't logged", async () => {
  const errors = vi.spyOn(console, "error").mockImplementation(() => {});
  const broken = {
    ...env,
    ASSETS: {
      fetch: async () => {
        throw new Error("secret detail");
      },
    },
  };
  const response = await worker.fetch(new Request("https://oneloneraven.com/"), broken);
  expect(response.status).toBe(500);
  expect(await response.text()).toMatch(/quote this reference: [0-9a-f-]{36}/);
  expect(JSON.stringify(errors.mock.calls)).not.toContain("secret detail");
});
