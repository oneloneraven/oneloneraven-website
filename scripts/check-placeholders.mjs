// Fails when any built page still has placeholder copy. Usage: node scripts/check-placeholders.mjs [dir]
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { findPlaceholders } from "../lib/placeholders.js";

const dir = process.argv[2] ?? "dist";
const pages = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter(file => file.endsWith(".html"));
const findings = pages.flatMap(file =>
  findPlaceholders(readFileSync(join(dir, file), "utf8")).map(text => `${file}: ${text}`),
);
if (findings.length) {
  console.log(`::error::${findings.length} placeholders remain, so this can't go to production:`);
  for (const finding of findings) console.log(`  ${finding}`);
  process.exitCode = 1;
} else {
  console.log(`No placeholders in ${pages.length} pages.`);
}
