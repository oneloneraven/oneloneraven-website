/** @typedef {"coming-soon" | "launching-soon" | "live"} Status */
/** @typedef {{ label: string, url: string }} Social */
/** @typedef {{ src: string, dark: string, alt: string }} Screenshot */
/**
 * @typedef {object} Product
 * @property {string} slug
 * @property {string} name
 * @property {Status} status
 * @property {string} pitch
 * @property {string} url
 * @property {Social[]} socials
 * @property {string} glow
 * @property {string} text
 * @property {string} logo
 * @property {Screenshot[]} screenshots
 * @property {boolean} placeholder
 */

/** @type {Record<Status, string>} */
export const STATUS_LABEL = { "coming-soon": "Coming soon", "launching-soon": "Launching soon", live: "Live now" };

const HEX = /^#[0-9a-f]{6}$/i;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const TEXT_FIELDS = ["slug", "name", "pitch", "url", "glow", "text", "logo"];

/**
 * Checks every product so a missing or wrong field fails the build, naming the product and the field.
 * @param {unknown[]} raw
 * @returns {Product[]}
 */
export function validateProducts(raw) {
  return raw.map((item, index) => {
    const product = /** @type {Record<string, unknown>} */ (item);
    const name = typeof product.slug === "string" && product.slug ? product.slug : `product ${index + 1}`;
    const fail = (/** @type {string} */ field, /** @type {string} */ problem) => {
      throw new Error(`${name}: ${field} ${problem}`);
    };
    for (const field of TEXT_FIELDS)
      if (typeof product[field] !== "string" || !product[field]) fail(field, "is missing");
    if (!Object.hasOwn(STATUS_LABEL, /** @type {string} */ (product.status)))
      fail("status", `must be one of ${Object.keys(STATUS_LABEL).join(", ")}`);
    if (!(/** @type {string} */ (product.url).startsWith("https://"))) fail("url", "must be https");
    if (!SLUG.test(name)) fail("slug", "must be lower case letters, digits and hyphens");
    for (const field of ["glow", "text"])
      if (!HEX.test(/** @type {string} */ (product[field]))) fail(field, "must be a hex colour like #6a4596");
    if (!Array.isArray(product.socials)) fail("socials", "must be a list");
    for (const social of /** @type {Social[]} */ (product.socials))
      if (!social?.label || !social?.url) fail("socials", "need a label and a url");
    if (!Array.isArray(product.screenshots)) fail("screenshots", "must be a list");
    for (const shot of /** @type {Screenshot[]} */ (product.screenshots))
      if (!shot?.src || !shot?.dark || !shot?.alt) fail("screenshots", "need a src, a dark version and alt text");
    if (typeof product.placeholder !== "boolean") fail("placeholder", "must be true or false");
    return /** @type {Product} */ (product);
  });
}

/**
 * Each product's colours as CSS, served as a stylesheet because the CSP allows no inline styles.
 * @param {Product[]} products
 * @returns {string}
 */
export function productsCss(products) {
  return products
    .map(({ slug, glow, text }) => `.product-row--${slug} {\n  --glow: ${glow};\n  --label: ${text};\n}\n`)
    .join("\n");
}
