import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { page } from "./helpers/build.js";

const text = (/** @type {Element | null | undefined} */ element) => element?.textContent?.replace(/\s+/g, " ").trim();
const PATREON = "https://www.patreon.com/oneloneraven";
const patreon = JSON.parse(readFileSync("views/_data/patreon.json", "utf8"));

test("the page has one main heading, the brand line", async () => {
  const doc = await page("/");
  const headings = doc.querySelectorAll("h1");
  expect(headings).toHaveLength(1);
  expect(text(headings[0])).toBe("Small, honest software.");
  expect(headings[0].hasAttribute("data-placeholder")).toBe(true);
});

test("the hero and the support section both ask for Patreon support", async () => {
  const doc = await page("/");
  for (const selector of [".hero", "#support"]) {
    const link = doc.querySelector(`${selector} a[href="${PATREON}"]`);
    expect(text(link), selector).toBe("Support on Patreon");
  }
  expect(doc.querySelector('.hero a[href="#products"]')).not.toBeNull();
});

test("the support section lists the Patreon tiers in order, monthly", async () => {
  const doc = await page("/");
  const tiers = [...doc.querySelectorAll("#support .tier")].map(tier => ({
    name: text(tier.querySelector(".tier-name")),
    price: text(tier.querySelector(".tier-price")),
  }));
  expect(tiers).toEqual(patreon.tiers);
  expect(text(doc.querySelector("#support"))).toContain("a month");
});

test("the founder section names Nix Crabtree", async () => {
  const doc = await page("/");
  expect(text(doc.querySelector("#founder h2"))).toBe("Nix Crabtree");
});

test("the main navigation links to products, story and support", async () => {
  const doc = await page("/");
  const links = [...doc.querySelectorAll('header nav[aria-label="Main"] a')].map(link => link.getAttribute("href"));
  expect(links).toEqual(["#products", "#story", "#support"]);
});

test("the footer links to One Lone Raven's socials, in order", async () => {
  const doc = await page("/");
  expect([...doc.querySelectorAll("footer .socials a")].map(text)).toEqual([
    "Instagram",
    "Facebook",
    "Threads",
    "UpScrolled",
    "Patreon",
  ]);
  expect(doc.querySelector(`footer .socials a[href="${PATREON}"]`)).not.toBeNull();
  expect(doc.querySelector('footer .socials a[href="https://www.instagram.com/oneloneraven/"]')).not.toBeNull();
});

test("the copy uses no en or em dashes and says free plainly", async () => {
  const doc = await page("/");
  const copy = `${doc.title} ${text(doc.body)}`;
  expect(copy).not.toMatch(/[–—]/);
  expect(copy).toMatch(/\bfree\b/i);
});

test("decoration is hidden from assistive technology and every link has a name", async () => {
  const doc = await page("/");
  for (const svg of doc.querySelectorAll("svg")) {
    const hidden = svg.closest('[aria-hidden="true"]');
    expect(hidden, svg.outerHTML.slice(0, 80)).not.toBeNull();
  }
  for (const link of doc.querySelectorAll("a")) {
    expect(text(link) || link.getAttribute("aria-label"), link.outerHTML).toBeTruthy();
  }
});
