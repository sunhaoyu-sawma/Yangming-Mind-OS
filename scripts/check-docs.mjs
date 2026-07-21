import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const contentRoots = readdirSync(root)
  .filter((name) => /^(0[0-8])_/.test(name))
  .map((name) => join(root, name));
const failures = [];

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

for (const file of contentRoots.flatMap(walk).filter((path) => path.endsWith(".md"))) {
  const name = relative(root, file);
  const text = readFileSync(file, "utf8");
  if (!text.trim()) failures.push(`${name}: empty file`);
  if (!text.startsWith("---\n")) failures.push(`${name}: missing YAML frontmatter`);
  for (const key of ["title:", "type:", "lang:", "updated:", "status:"]) {
    if (!text.slice(0, 600).includes(key)) failures.push(`${name}: missing ${key}`);
  }
  const body = text.replace(/^---[\s\S]*?---\n/, "");
  const prose = body.replace(/^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)\s*$/gm, "");
  const h1Count = (prose.match(/^# [^#]/gm) || []).length;
  if (h1Count !== 1) failures.push(`${name}: expected one H1, found ${h1Count}`);
  if (/\b(?:TODO|TBD)\b|后续可以加入|coming soon/i.test(body)) failures.push(`${name}: unresolved placeholder text`);
  if (statSync(file).size > 100_000) failures.push(`${name}: Markdown file exceeds 100 KB`);
}

if (failures.length) {
  console.error(`Documentation checks failed (${failures.length}):\n${failures.join("\n")}`);
  process.exit(1);
}

console.log("Content metadata and document structure are valid.");
