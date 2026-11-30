import { parseHTML } from "linkedom";
import { expect, test } from "vitest";
import { flockSvg } from "../lib/flock.js";

const parse = (/** @type {string} */ svg) => parseHTML(`<body>${svg}</body>`).document.querySelector("svg");

test("the same seed draws the same flock", () => {
  expect(flockSvg({ seed: 7, count: 40 })).toBe(flockSvg({ seed: 7, count: 40 }));
});

test("a different seed draws a different flock", () => {
  expect(flockSvg({ seed: 7, count: 40 })).not.toBe(flockSvg({ seed: 8, count: 40 }));
});

test("the flock is decorative, has the requested squares and stays faint to solid", () => {
  const svg = parse(flockSvg({ seed: 7, count: 260 }));
  expect(svg?.getAttribute("aria-hidden")).toBe("true");
  expect(svg?.getAttribute("focusable")).toBe("false");
  expect(svg?.getAttribute("class")).toBe("flock");
  expect(svg?.getAttribute("viewBox")).toBe("0 0 1000 260");
  const rects = [...(svg?.querySelectorAll("rect") ?? [])];
  expect(rects).toHaveLength(260);
  for (const rect of rects) {
    const opacity = Number(rect.getAttribute("fill-opacity"));
    expect(opacity).toBeGreaterThanOrEqual(0.25);
    expect(opacity).toBeLessThanOrEqual(0.9);
  }
});
