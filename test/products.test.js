import { expect, test } from "vitest";
import { STATUS_LABEL, validateProducts } from "../lib/products.js";
import { buildSite, page } from "./helpers/build.js";

const text = (/** @type {Element | null | undefined} */ element) => element?.textContent?.replace(/\s+/g, " ").trim();

const valid = {
  slug: "climbing-logbook",
  name: "Climbing Logbook",
  status: "coming-soon",
  pitch: "Log your climbs.",
  url: "https://climbinglogbook.com/",
  socials: [],
  glow: "#ff2727",
  text: "#ff5a5a",
  logo: "/products/climbing-logbook.svg",
  screenshots: [],
  placeholder: true,
};

test("an unknown status fails the build, naming the product and the field", () => {
  expect(() => validateProducts([{ ...valid, status: "beta" }])).toThrow("climbing-logbook: status");
});

test("a product's site must be https", () => {
  expect(() => validateProducts([{ ...valid, url: "http://climbinglogbook.com/" }])).toThrow("climbing-logbook: url");
});

test("a missing field fails the build, naming the product and the field", () => {
  const { pitch, ...missing } = valid;
  expect(() => validateProducts([missing])).toThrow("climbing-logbook: pitch");
});

test("a screenshot without alt text fails the build", () => {
  expect(() =>
    validateProducts([
      { ...valid, screenshots: [{ src: "/products/x.webp", dark: "/products/x-dark.webp", alt: "" }] },
    ]),
  ).toThrow("climbing-logbook: screenshots");
});

test("a screenshot without a dark version fails the build", () => {
  expect(() => validateProducts([{ ...valid, screenshots: [{ src: "/products/x.webp", alt: "x" }] }])).toThrow(
    "climbing-logbook: screenshots",
  );
});

test("the products section shows Deaftly, Climbing Logbook and Beyond Borders, in order", async () => {
  const doc = await page("/");
  const rows = [...doc.querySelectorAll("#products article.product-row")];
  expect(rows.map(row => text(row.querySelector("h3")))).toEqual(["Deaftly", "Climbing Logbook", "Beyond Borders"]);
  expect(rows.map(row => text(row.querySelector(".status")))).toEqual([
    STATUS_LABEL["launching-soon"],
    STATUS_LABEL["coming-soon"],
    STATUS_LABEL.live,
  ]);
  expect(rows.map(row => row.querySelector("a.button")?.getAttribute("href"))).toEqual([
    "https://deaftly.com/",
    "https://climbinglogbook.com/",
    "https://wearebeyondborders.com/",
  ]);
  expect(rows.map(row => row.classList.contains("flip"))).toEqual([false, true, false]);
});

test("a product without screenshots shows no empty frames", async () => {
  const doc = await page("/");
  const rows = [...doc.querySelectorAll("#products article.product-row")];
  expect(rows.map(row => row.querySelectorAll(".shots img").length)).toEqual([2, 0, 0]);
  expect(rows[1].querySelector(".shots")).toBeNull();
  expect(rows[2].querySelector(".shots")).toBeNull();
});

test("logos are decorative, screenshots are described and glows are hidden", async () => {
  const doc = await page("/");
  for (const row of doc.querySelectorAll("#products article.product-row")) {
    expect(row.querySelector("img.logo")?.getAttribute("alt")).toBe("");
    for (const shot of row.querySelectorAll(".shots img")) expect(shot.getAttribute("alt")).toBeTruthy();
    expect(row.querySelector(".glow")?.getAttribute("aria-hidden")).toBe("true");
  }
});

test("a product colour must be a hex colour", () => {
  expect(() => validateProducts([{ ...valid, glow: "red" }])).toThrow("climbing-logbook: glow");
});

test("each product's colours are served as a stylesheet, not inline styles", async () => {
  const css = (await buildSite()).get("/styles/products.css");
  expect(css).toContain(".product-row--deaftly {\n  --glow: #6a4596;\n  --label: #c7a8e6;\n}");
  const doc = await page("/");
  expect(doc.querySelectorAll("[style]")).toHaveLength(0);
  expect(doc.querySelector('link[href^="/styles/products.css?v="]')).not.toBeNull();
});

test("each product links to its Instagram, Facebook and Threads, and Beyond Borders to its UpScrolled", async () => {
  const doc = await page("/");
  const links = [...doc.querySelectorAll("#products article.product-row")].map(row =>
    [...row.querySelectorAll(".socials a")].map(link => link.getAttribute("href")),
  );
  expect(links).toEqual([
    ["https://www.instagram.com/deaftly/", "https://www.facebook.com/deaftlyapp", "https://www.threads.com/@deaftly"],
    [
      "https://www.instagram.com/myclimbinglogbook/",
      "https://www.facebook.com/myclimbinglogbook",
      "https://www.threads.com/@myclimbinglogbook",
    ],
    [
      "https://www.instagram.com/wearebeyondbordersapp/",
      "https://www.facebook.com/wearebeyondborders",
      "https://www.threads.com/@wearebeyondbordersapp",
      "https://upscrolled.com/@wearebeyondborders",
    ],
  ]);
});

test("Deaftly's pitch is its approved long tagline", async () => {
  const doc = await page("/");
  const pitch = doc.querySelector(".product-row--deaftly .pitch");
  expect(text(pitch)).toBe("An app to help deaf people communicate with hearing people quickly and easily");
  expect(pitch?.hasAttribute("data-placeholder")).toBe(false);
});

test("Climbing Logbook's pitch is its brand tagline", async () => {
  const doc = await page("/");
  const pitch = doc.querySelector(".product-row--climbing-logbook .pitch");
  expect(text(pitch)).toBe("Log your climbs. Visualise your progress.");
  expect(pitch?.hasAttribute("data-placeholder")).toBe(false);
});

test("every product lists Instagram, Facebook and Threads, in that order", async () => {
  const doc = await page("/");
  for (const row of doc.querySelectorAll("#products article.product-row"))
    expect([...row.querySelectorAll(".socials a")].map(text).slice(0, 3)).toEqual(["Instagram", "Facebook", "Threads"]);
});
