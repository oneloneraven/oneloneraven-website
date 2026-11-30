import { expect, test } from "vitest";
import { buildSite, page } from "./helpers/build.js";

test("the home page declares British English and is titled One Lone Raven", async () => {
  const doc = await page("/");
  expect(doc.documentElement.lang).toBe("en-GB");
  expect(doc.title).toBe("One Lone Raven");
  expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toBeTruthy();
  expect(doc.querySelector('meta[name="color-scheme"]')?.getAttribute("content")).toBe("dark");
});

test("no page ships JavaScript", async () => {
  for (const [url, html] of await buildSite()) expect(html, url).not.toMatch(/<script/i);
});

test("stylesheets, fonts, icons and images load from the site itself", async () => {
  const doc = await page("/");
  for (const element of doc.querySelectorAll("link[href]:not([rel=canonical]), img[src], source[srcset], use[href]")) {
    const url = element.getAttribute("href") ?? element.getAttribute("src") ?? element.getAttribute("srcset") ?? "";
    expect(url, element.outerHTML).toMatch(/^[/#]/);
  }
});

test("a skip link leads to the main landmark", async () => {
  const doc = await page("/");
  expect(doc.body.querySelector("a")?.getAttribute("href")).toBe("#main");
  expect(doc.querySelector("main#main")).not.toBeNull();
});

test("pages load the hashed stylesheet and preload both self-hosted fonts", async () => {
  const doc = await page("/");
  expect(doc.querySelector('link[rel="stylesheet"]')?.getAttribute("href")).toMatch(
    /^\/styles\/site\.css\?v=[0-9a-f]{10}$/,
  );
  const preloads = [...doc.querySelectorAll('link[rel="preload"][as="font"]')].map(link => link.getAttribute("href"));
  expect(preloads).toEqual(["/fonts/atkinson-hyperlegible-next.woff2", "/fonts/bricolage-grotesque.woff2"]);
});

test("the raven symbol is defined once and hidden from assistive technology", async () => {
  const doc = await page("/");
  expect(doc.querySelectorAll("symbol#raven")).toHaveLength(1);
  expect(doc.querySelector("symbol#raven")?.closest("svg")?.getAttribute("aria-hidden")).toBe("true");
});

test("shared links show the brand share image, from the site itself", async () => {
  const doc = await page("/");
  const meta = (/** @type {string} */ key) =>
    doc.querySelector(`meta[property="${key}"], meta[name="${key}"]`)?.getAttribute("content");
  expect(meta("og:image")).toBe("https://oneloneraven.com/og/default.png");
  expect(meta("og:image:width")).toBe("1200");
  expect(meta("og:image:height")).toBe("630");
  expect(meta("og:image:alt")).toBe("One Lone Raven: the name beside a raven, over a flock of squares.");
  expect(meta("twitter:card")).toBe("summary_large_image");
});
