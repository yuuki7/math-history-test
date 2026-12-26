import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const data = JSON.parse(readFileSync("data/events.json", "utf8"));
const esc = (s) =>
  String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const rows = data.events
  .map(
    (e) => `      <tr id="${esc(e.id)}" data-region="${esc(e.region)}" data-year="${e.year}">
        <td>${esc(e.date_range)}<br><small>${esc(e.dating_basis)}</small></td>
        <td>${esc(e.title)}</td>
        <td>${esc(e.region)}</td>
        <td>${esc(e.summary)}</td>
        <td><a href="${esc(e.source.url)}">${esc(e.source.name)}</a></td>
      </tr>`,
  )
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(data.title)} | math-test</title>
<style>
body { font-family: sans-serif; margin: 2rem auto; max-width: 72rem; padding: 0 1rem; line-height: 1.6; }
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #999; padding: 0.4rem 0.6rem; text-align: left; vertical-align: top; }
</style>
</head>
<body>
<h1>${esc(data.title)}</h1>
<p>${esc(data.description)}</p>
<p>収録 ${data.events.length} 件。データ本体は <a href="events.json">events.json</a>。</p>
<p><label>地域で絞る: <select id="region"><option value="">全て</option></select></label></p>
<table>
<thead><tr><th>年代</th><th>事項</th><th>地域</th><th>概要</th><th>出典</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
<script>
const sel = document.getElementById("region");
const regions = [...new Set([...document.querySelectorAll("tr[data-region]")].map((r) => r.dataset.region))];
for (const r of regions) { const o = document.createElement("option"); o.value = r; o.textContent = r; sel.append(o); }
sel.addEventListener("change", () => {
  for (const row of document.querySelectorAll("tr[data-region]")) {
    row.style.display = !sel.value || row.dataset.region === sel.value ? "" : "none";
  }
});
</script>
</body>
</html>
`;

mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", html);
writeFileSync("dist/events.json", JSON.stringify(data, null, 2) + "\n");
console.log(`built dist/index.html with ${data.events.length} events`);
