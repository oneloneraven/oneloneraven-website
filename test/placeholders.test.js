import { expect, test } from "vitest";
import { findPlaceholders } from "../lib/placeholders.js";
import { buildSite } from "./helpers/build.js";

test("placeholder copy is found by its marker", () => {
  expect(findPlaceholders("<p data-placeholder>Story</p><p>Real</p>")).toEqual(["Story"]);
});

test("a placeholder link is reported by its name and target", () => {
  expect(findPlaceholders('<a href="#" data-placeholder>Instagram</a>')).toEqual(['Instagram (href="#")']);
});

test("clean HTML has no placeholders", () => {
  expect(findPlaceholders("<p>Real</p>")).toEqual([]);
});

test("the first cut still has placeholders, so it can't reach production yet", async () => {
  const html = (await buildSite()).get("/") ?? "";
  expect(findPlaceholders(html)).toContain("A two or three line bio goes here.");
});
