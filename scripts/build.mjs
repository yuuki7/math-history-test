import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname } from "node:path";

// Minimal Markdown-to-HTML for this repository's own files:
// headings, paragraphs, bullet lists, links, bold, italic.
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function inline(s) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/\.md$/, ".html")}">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function render(md) {
  const out = [];
  let inList = false;
  for (const line of md.split("\n")) {
    const h = line.match(/^(#{1,3}) (.+)$/);
    const li = line.match(/^- (.+)$/);
    if (li && !inList) { out.push("<ul>"); inList = true; }
    if (!li && inList) { out.push("</ul>"); inList = false; }
    if (h) out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
    else if (li) out.push(`<li>${inline(li[1])}</li>`);
    else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  if (inList) out.push("</ul>");
  return out.join("\n");
}

function page(title, md) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | math-test</title>
<style>body { font-family: sans-serif; margin: 2rem auto; max-width: 56rem; padding: 0 1rem; line-height: 1.6; }</style>
</head>
<body>
${render(md)}
</body>
</html>
`;
}

rmSync("dist", { recursive: true, force: true });
function emit(srcPath, outPath) {
  const md = readFileSync(srcPath, "utf8");
  const title = md.split("\n")[0].replace(/^# /, "");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, page(title, md));
}
emit("README.md", "dist/index.html");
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
