import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { page } from "./helpers/build.js";

const file = (/** @type {string | null | undefined} */ url) => url?.split("?")[0];

test("every screenshot has a dark version for visitors using dark mode", async () => {
  const images = [...(await page("/")).querySelectorAll(".shots img")];
  expect(images.length).toBeGreaterThan(0);
  for (const image of images) {
    const source = image.parentElement?.querySelector("source");
    expect(source?.getAttribute("media")).toBe("(prefers-color-scheme: dark)");
    expect(source?.getAttribute("srcset")).toMatch(/\?v=[0-9a-f]{10}$/);
    expect(file(source?.getAttribute("srcset"))).toBe(file(image.getAttribute("src"))?.replace(".webp", "-dark.webp"));
  }
});

test("the brand repository updates both versions of every screenshot", () => {
  const copies = Object.entries(JSON.parse(readFileSync("brand-assets.json", "utf8")).files);
  const light = copies.filter(([from]) => !from.includes("/website-dark-"));
  expect(copies.length).toBe(2 * light.length);
  for (const [from, to] of light)
    expect(copies).toContainEqual([
      from.replace("/website-", "/website-dark-"),
      String(to).replace(".webp", "-dark.webp"),
    ]);
});
