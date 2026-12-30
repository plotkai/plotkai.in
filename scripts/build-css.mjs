import fs from "node:fs";
import path from "node:path";
import { compile } from "../node_modules/tailwindcss/dist/lib.mjs";

const root = process.cwd();
const scanDirs = [
  path.join(root, "layouts"),
  path.join(root, "content"),
  path.join(root, "assets/js"),
];
const scanExts = new Set([".html", ".md", ".json", ".js"]);

function collectFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, out);
    } else if (scanExts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function extractCandidates(files) {
  const candidates = new Set();
  const tokenRegex = /[^\s"'`<>=(){};,]+/g;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const matches = text.match(tokenRegex);
    if (!matches) continue;
    for (const token of matches) {
      candidates.add(token);
      if (token.includes(":")) {
        candidates.add(token);
      }
    }
  }
  for (const extra of [
    "hidden",
    "rotate-180",
    "rotate-45",
    "-rotate-45",
    "translate-y-2",
    "-translate-y-2",
    "opacity-0",
    "w-6",
    "is-active",
    "is-visible",
    "bg-red-500/10",
    "border-red-500/30",
    "text-red-700",
    "bg-emerald-500/10",
    "border-emerald-500/30",
    "text-emerald-800",
  ]) {
    candidates.add(extra);
  }
  return [...candidates];
}

const cssInput = `@import "tailwindcss";

@theme {
  --color-brand-dark: #112a2f;
  --color-brand-teal: #0f766e;
  --color-brand-coral: #dc4c1f;
  --color-brand-crimson: #991b1b;
  --color-brand-white: #ffffff;
  --color-cr-paper: #fbfaf7;
  --color-cr-paper-2: #f2f0ea;
  --color-cr-rule: #e4e1d8;
  --color-cr-studio: #0e2226;
  --color-cr-ink: #112a2f;
  --font-inter: "Geist", "Inter", sans-serif;
  --font-space: "Gabarito", "Space Grotesk", sans-serif;
  --font-display: "Gabarito", "Space Grotesk", sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
}
`;

const compiler = await compile(cssInput, {
  base: root,
  loadStylesheet: async (id, base) => {
    const resolved =
      id === "tailwindcss"
        ? path.join(root, "node_modules/tailwindcss/index.css")
        : path.resolve(base, id);
    return {
      path: resolved,
      base: path.dirname(resolved),
      content: fs.readFileSync(resolved, "utf8"),
    };
  },
});

const files = scanDirs.flatMap((d) => collectFiles(d));
const candidates = extractCandidates(files);
const compiled = compiler.build(candidates);

const outPath = path.join(root, "assets/css/tailwind.css");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, compiled, "utf8");
console.log(`Built ${outPath} (${compiled.length} bytes from ${files.length} files)`);
