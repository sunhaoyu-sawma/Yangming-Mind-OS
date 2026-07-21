import { readdirSync } from "node:fs";
import { basename, join } from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", "work", "cache", "dist"]);
const allowed = /^[.A-Za-z0-9_\-\u3400-\u9fff]+$/u;
const failures = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = join(directory, entry.name);
    const name = basename(full);
    if (!allowed.test(name) || /\s/.test(name)) failures.push(full.replace(`${root}/`, ""));
    if (entry.isDirectory()) walk(full);
  }
}

walk(root);

if (failures.length) {
  console.error(`Invalid file names (${failures.length}):\n${failures.join("\n")}`);
  process.exit(1);
}

console.log("File names follow the repository convention.");
