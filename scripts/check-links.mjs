import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve } from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", "work", "cache", "dist"]);

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (ignored.has(entry.name)) return [];
    const full = join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function targetExists(fromFile, rawTarget) {
  const withoutTitle = rawTarget.trim().replace(/^<|>$/g, "").split(/\s+[\"']/)[0];
  if (!withoutTitle || withoutTitle.startsWith("#") || /^(https?:|mailto:|tel:|data:)/i.test(withoutTitle)) return true;

  let decoded;
  try {
    decoded = decodeURIComponent(withoutTitle.split("#")[0].split("?")[0]);
  } catch {
    decoded = withoutTitle.split("#")[0].split("?")[0];
  }

  const candidate = decoded.startsWith("/")
    ? resolve(root, `.${decoded}`)
    : resolve(dirname(fromFile), decoded);

  const candidates = [candidate];
  if (!extname(candidate)) {
    candidates.push(`${candidate}.md`, join(candidate, "README.md"), join(candidate, "index.md"));
  }
  return candidates.some((path) => existsSync(path) && (statSync(path).isFile() || statSync(path).isDirectory()));
}

const failures = [];
for (const file of walk(root).filter((path) => path.endsWith(".md"))) {
  const text = readFileSync(file, "utf8");
  const standardLinks = [...text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
  const wikiLinks = [...text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g)].map((match) => match[1]);
  for (const target of [...standardLinks, ...wikiLinks]) {
    if (!targetExists(file, target)) failures.push(`${file.replace(`${root}/`, "")}: ${target}`);
  }
}

if (failures.length) {
  console.error(`Broken local links (${failures.length}):\n${failures.join("\n")}`);
  process.exit(1);
}

console.log("Local Markdown links are valid.");
