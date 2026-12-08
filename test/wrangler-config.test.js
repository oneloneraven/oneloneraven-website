import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const config = JSON.parse(
  readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, ""),
);

test("every environment, previews included, writes request metrics to oneloneraven_website_requests", () => {
  const scopes = { top: config, ...config.env, previews: config.env.preview.previews };
  for (const [name, env] of Object.entries(scopes)) {
    expect(env.analytics_engine_datasets, name).toEqual([
      { binding: "REQUESTS", dataset: "oneloneraven_website_requests" },
    ]);
  }
});
