import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { browser, expect } from "@wdio/globals";

const WCAG_22_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const PAGES = ["/"];
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

async function violations() {
  await browser.execute(axeSource);
  const result = await browser.execute(
    tags => window.axe.run(document, { runOnly: { type: "tag", values: tags } }),
    WCAG_22_AA,
  );
  return result.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(" ")).join(", ")}`);
}

// The site is dark only, so it's scanned at a phone and a desktop width instead of in two themes.
for (const [width, height] of [
  [375, 812],
  [1280, 800],
]) {
  describe(`${width}px wide @safari`, () => {
    before(async () => {
      if (browser.isBidi) await browser.setViewport({ width, height });
      else await browser.setWindowSize(width, height);
    });

    for (const path of PAGES) {
      it(`${path} has no WCAG 2.2 AA violations`, async () => {
        await browser.url(path);
        expect(await violations()).toEqual([]);
      });
    }
  });
}
