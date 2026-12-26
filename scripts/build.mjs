import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";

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

mkdirSync("dist/timeline", { recursive: true });
writeFileSync("dist/index.html", page("History of mathematics", readFileSync("README.md", "utf8")));
for (const f of readdirSync("timeline")) {
  if (!f.endsWith(".md")) continue;
  const md = readFileSync(`timeline/${f}`, "utf8");
  const title = md.split("\n")[0].replace(/^# /, "");
  writeFileSync(`dist/timeline/${f.replace(/\.md$/, ".html")}`, page(title, md));
}
console.log("built dist/ from Markdown");
