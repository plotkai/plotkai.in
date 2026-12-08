import fs from "node:fs";
import path from "node:path";
import { compile } from "../node_modules/tailwindcss/dist/lib.mjs";

const root = process.cwd();
const scanDirs = [path.join(root, "layouts"), path.join(root, "content")];
const scanExts = new Set([".html", ".md", ".json"]);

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
      // Also split class lists separated by colon or slash edge cases if needed
      if (token.includes(":")) {
        // Keep full token (e.g. md:text-5xl, hover:bg-white/10)
        candidates.add(token);
      }
    }
  }
  // Ensure JS-toggled classes are always present
  for (const extra of ["hidden", "rotate-180", "rotate-45", "-rotate-45", "translate-y-2", "-translate-y-2", "opacity-0", "w-6", "bg-brand-dark/95", "backdrop-blur-xl", "shadow-2xl", "border-b", "border-white/10", "bg-red-500/15", "border-red-400/30", "text-red-200", "bg-emerald-500/15", "border-emerald-400/30", "text-emerald-200"]) {
    candidates.add(extra);
  }
  return [...candidates];
}

const cssInput = `@import "tailwindcss";

@theme {
  --color-brand-dark: #133339;
  --color-brand-teal: #008080;
  --color-brand-coral: #ff7f50;
  --color-brand-crimson: #8b0000;
  --color-brand-white: #ffffff;
  --font-inter: "Inter", sans-serif;
  --font-space: "Space Grotesk", sans-serif;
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

// Simple safe CSS whitespace minification
const outPath = path.join(root, "assets/css/tailwind.css");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, compiled, "utf8");
console.log(`Built ${outPath} (${compiled.length} bytes from ${files.length} files)`);
