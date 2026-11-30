import { browser, expect } from "@wdio/globals";

const overflowing = () =>
  browser.execute(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("body *")]
      .filter(element => element.getBoundingClientRect().right > width + 1 && !element.closest(".glow, .flock, .perch"))
      .map(
        element =>
          `${element.tagName.toLowerCase()}.${element.className} (${Math.round(element.getBoundingClientRect().right)}px > ${width}px)`,
      )
      .slice(0, 5);
  });

describe("small screens and large text (Chrome and Firefox; Safari can't set the viewport)", () => {
  before(async function () {
    if (!browser.isBidi) this.skip();
  });

  it("doesn't scroll sideways at 320px with text at 200%", async () => {
    await browser.setViewport({ width: 320, height: 640 });
    await browser.url("/");
    await browser.execute(() => {
      document.documentElement.style.fontSize = "200%";
    });
    expect(await overflowing()).toEqual([]);
    expect(await browser.execute(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const clipped = await browser.execute(() =>
      [...document.querySelectorAll(".product-row h3")]
        .filter(heading => heading.scrollWidth > heading.clientWidth)
        .map(heading => heading.textContent),
    );
    expect(clipped).toEqual([]);
  });

  it("puts each product's screenshots below its text on a phone", async () => {
    await browser.setViewport({ width: 375, height: 812 });
    await browser.url("/");
    const rows = await browser.execute(() =>
      [...document.querySelectorAll(".product-row")]
        .filter(row => row.querySelector(".shots"))
        .map(row => ({
          textBottom: row.querySelector(".product-text").getBoundingClientRect().bottom,
          shotsTop: row.querySelector(".shots").getBoundingClientRect().top,
        })),
    );
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) expect(row.shotsTop).toBeGreaterThanOrEqual(row.textBottom);
  });
});
