import { parseHTML } from "linkedom";

/**
 * The text of every element marked as placeholder copy, so a production deploy can refuse to ship it.
 * @param {string} html
 * @returns {string[]}
 */
export function findPlaceholders(html) {
  const { document } = parseHTML(html);
  return [...document.querySelectorAll("[data-placeholder]")].map(element => {
    const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
    const href = element.getAttribute("href");
    return href === "#" ? `${text} (href="#")` : text;
  });
}
