import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");
const srcRoot = path.join(projectRoot, "src");

// 400x500 light gray placeholder PNG
const PLACEHOLDER = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAZAAAAHwCAYAAABW1K0vAAAAMElEQVR42u3BAQ0AAADCoPdPbQ43oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIC3AYbAAAF0h1nKAAAAAElFTkSuQmCC",
  "base64"
);

const importRe = /from\s+["']([^"']+\.png)["']/g;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) processFile(full);
  }
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  let match;
  while ((match = importRe.exec(content))) {
    const rel = match[1];
    if (!rel.endsWith(".png")) continue;
    const base = rel.startsWith(".") ? path.dirname(filePath) : srcRoot;
    const relPath = rel.startsWith("@/") ? rel.slice(2) : rel;
    const out = path.resolve(base, relPath);
    const dir = path.dirname(out);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(out)) fs.writeFileSync(out, PLACEHOLDER);
  }
}

walk(srcRoot);
console.log("Placeholder images ready.");
