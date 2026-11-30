import { $$, browser, expect } from "@wdio/globals";

describe("home page @safari", () => {
  it("serves the built page with one main heading", async () => {
    await browser.url("/");
    await expect(browser).toHaveTitle("One Lone Raven");
    await expect($$("h1")).toBeElementsArrayOfSize(1);
  });
});
