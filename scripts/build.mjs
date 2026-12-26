import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname } from "node:path";

// Minimal Markdown-to-HTML for this repository's own files:
// headings, paragraphs, bullet lists, links, bold, italic.
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function mathify(s) {
  // The Markdown source writes powers in plain text (2^(n-1), x^2). On the
  // Pages display surface only, turn those into TeX for MathJax; the
  // Markdown remains the source of truth and is not rewritten.
  return s
    .replace(/([A-Za-z0-9)]+)\^\(([^()]+)\)/g, (_, b, e) => `$${b}^{${e.replaceAll("−", "-")}}$`)
    .replace(/([A-Za-z0-9)]+)\^([A-Za-z0-9]+)/g, (_, b, e) => `$${b}^{${e}}$`);
}

function inline(s, math = false) {
  if (math) s = mathify(s);
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/\.md$/, ".html")}">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function render(md, math = false) {
  const out = [];
  let inList = false;
  for (const line of md.split("\n")) {
    const h = line.match(/^(#{1,3}) (.+)$/);
    const li = line.match(/^- (.+)$/);
    if (li && !inList) { out.push("<ul>"); inList = true; }
    if (!li && inList) { out.push("</ul>"); inList = false; }
    if (h) out.push(`<h${h[1].length}>${inline(h[2], math)}</h${h[1].length}>`);
    else if (li) out.push(`<li>${inline(li[1], math)}</li>`);
    else if (line.trim()) out.push(`<p>${inline(line, math)}</p>`);
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

function page(title, md, math = false) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | math-test</title>
<style>body { font-family: sans-serif; margin: 2rem auto; max-width: 56rem; padding: 0 1rem; line-height: 1.6; }</style>
<script>
window.MathJax = {
  tex: { inlineMath: [["$", "$"]], displayMath: [["$$", "$$"]] },
  output: { fontExtensions: ["mathjax-euler"] },
};
</script>
<script async src="https://cdn.jsdelivr.net/npm/mathjax@4/tex-chtml.js"></script>
</head>
<body>
${render(md, math)}
</body>
</html>
`;
}

rmSync("dist", { recursive: true, force: true });
function emit(srcPath, outPath) {
  const md = readFileSync(srcPath, "utf8");
  const title = md.split("\n")[0].replace(/^# /, "");
  mkdirSync(dirname(outPath), { recursive: true });
  const math = srcPath === "README.md" || srcPath.startsWith("timeline/");
  writeFileSync(outPath, page(title, md, math));
}
emit("README.md", "dist/index.html");
emit("COVERAGE.md", "dist/COVERAGE.html");
for (const dir of ["timeline", "texts"]) {
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = `${d}/${f}`;
      if (statSync(p).isDirectory()) walk(p);
      else if (f.endsWith(".md")) emit(p, `dist/${p.replace(/\.md$/, ".html")}`);
    }
  };
  walk(dir);
}
console.log("built dist/ from Markdown");
