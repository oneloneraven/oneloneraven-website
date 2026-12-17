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
  expect(text(headings[0])).toBe("Tech without privilege");
  expect(headings[0].hasAttribute("data-placeholder")).toBe(false);
});

test("the hero and the support section both ask for Patreon support", async () => {
  const doc = await page("/");
  for (const selector of [".hero", "#support"]) {
    const link = doc.querySelector(`${selector} a[href="${PATREON}"]`);
    expect(text(link), selector).toBe("Support on Patreon");
  }
  expect([...doc.querySelectorAll(".hero .actions a")].map(link => [text(link), link.getAttribute("href")])).toEqual([
    ["Support on Patreon", PATREON],
    ["Our products", "#products"],
    ["Our story", "#story"],
  ]);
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

test("our story is the approved copy, in order, with no placeholder and no Patreon-only paragraph", async () => {
  const doc = await page("/");
  const story = doc.querySelector("#story .prose");
  expect(story?.hasAttribute("data-placeholder")).toBe(false);
  expect([...(story?.querySelectorAll("p") ?? [])].map(text)).toEqual([
    "Hi! I'm Nix, founder of One Lone Raven. A software studio founded on the principles of ethical, privacy-first tech. I create apps and services which I put out into the world for free.",
    "Why? Because I believe in the democratisation of tech: tech for good; tech without privilege; tech without paywalls or ads or data harvesting.",
    "How? Because of people like you. One Lone Raven is supported by patrons. People who believe in what I do, or find my apps and services useful.",
    "By becoming a patron, even for one month, you directly support what I do and you pay for those who can't afford to, so everybody gets the same benefit. That's tech without privilege.",
    "Thanks for reading, and thanks for supporting One Lone Raven.",
  ]);
  expect(story?.querySelector("a")).toBeNull();
  expect([...(story?.querySelectorAll("strong") ?? [])].map(text)).toEqual(["Nix", "One Lone Raven", "Why?", "How?"]);
});

test("the founder section has the bio and a lazy, sized, described photo", async () => {
  const doc = await page("/");
  expect(text(doc.querySelector("#founder .prose"))).toMatch(
    /^I've worked in tech for 30\+ years, creating software, integrations, and architecture /,
  );
  expect(doc.querySelector("#founder [data-placeholder]")).toBeNull();
  const img = doc.querySelector("#founder img");
  expect(img?.getAttribute("alt")).toBe("Nix, founder of One Lone Raven");
  expect(img?.getAttribute("loading")).toBe("lazy");
  expect([img?.getAttribute("width"), img?.getAttribute("height")]).toEqual(["800", "800"]);
  expect(img?.getAttribute("src")).toMatch(/^\/founder\/nix\.jpg\?v=/);
  expect(doc.querySelector('#founder source[type="image/webp"]')?.getAttribute("srcset")).toMatch(
    /^\/founder\/nix\.webp\?v=/,
  );
});

test("the main navigation links to products, story and support", async () => {
  const doc = await page("/");
  const links = [...doc.querySelectorAll('header nav[aria-label="Main"] a')].map(link => [
    text(link),
    link.getAttribute("href"),
  ]);
  expect(links).toEqual([
    ["Products", "#products"],
    ["Story", "#story"],
    ["Support us", "#support"],
  ]);
});

test("section headings echo the hero buttons", async () => {
  const doc = await page("/");
  expect(text(doc.querySelector("#products h2"))).toBe("Our products");
  expect(text(doc.querySelector("#story h2"))).toBe("Our story");
  expect(text(doc.querySelector("#support h2"))).toBe("Support One Lone Raven");
});

test("the hero sub-heading is the final copy", async () => {
  const doc = await page("/");
  const lede = doc.querySelector(".hero .lede");
  expect(text(lede)).toBe(
    "One Lone Raven is founded on democratising ethical, privacy-first tech. Our apps are free for individuals, and supported by our patrons. Ad-free, no paywalls, and we don't harvest your data to sell.",
  );
  expect(lede?.hasAttribute("data-placeholder")).toBe(false);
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
