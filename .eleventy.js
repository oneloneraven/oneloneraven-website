import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { flockSvg } from "./lib/flock.js";
import { productsCss, STATUS_LABEL } from "./lib/products.js";

/** @type {Map<string, string>} */
const hashes = new Map();

/**
 * The path with a short hash of the file's contents, so long-lived caches never serve a stale copy.
 * @param {string} path
 */
function assetUrl(path) {
  if (!hashes.has(path))
    hashes.set(
      path,
      createHash("sha256")
        .update(readFileSync(`static${path}`))
        .digest("hex")
        .slice(0, 10),
    );
  return `${path}?v=${hashes.get(path)}`;
}

/** @param {import("@11ty/eleventy").UserConfig} config */
export default function (config) {
  config.addPassthroughCopy({ static: "/" });
  config.addFilter("asset", assetUrl);
  config.addGlobalData("statusLabel", STATUS_LABEL);
  config.addFilter("productsCss", productsCss);
  config.addFilter("hash", (/** @type {string} */ value) =>
    createHash("sha256").update(value).digest("hex").slice(0, 10),
  );
  config.addShortcode("flock", (/** @type {number} */ seed, /** @type {number} */ count) => flockSvg({ seed, count }));
  return {
    dir: { input: "views", output: "dist", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
  };
}
