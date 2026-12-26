import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";

function eraRange(name) {
  const m = name.match(/^(b?)(\d{5})-(b?)(\d{5})\.md$/);
  assert.ok(m, `bad era file name ${name}`);
  const lo = m[1] ? -Number(m[2]) : Number(m[2]);
  const hi = m[3] ? -Number(m[4]) : Number(m[4]);
  // The earliest file is open-ended below (its start year is a representative value).
  return [lo <= -20000 ? -Infinity : lo, hi];
}
const eras = readdirSync("timeline")
  .filter((name) => name.endsWith(".md"))
  .map((name) => [`timeline/${name}`, ...eraRange(name)])
  .sort((a, b) => a[1] - b[1]);

function parse(file) {
  const text = readFileSync(file, "utf8");
  const entries = [];
  for (const block of text.split(/^## /m).slice(1)) {
    const heading = block.split("\n")[0];
    const m = heading.match(/^(?:c\. )?(\d+)( BCE)? — (.+)$/);
    assert.ok(m, `${file}: bad heading "${heading}"`);
    const year = m[2] ? -Number(m[1]) : Number(m[1]);
    const fields = {};
    for (const line of block.split("\n").slice(1)) {
      const f = line.match(/^- ([A-Za-z ]+): (.+)$/);
      if (f) fields[f[1]] = f[2];
    }
    entries.push({ file, heading, year, title: m[3], fields, block });
  }
  return entries;
}

const all = eras.flatMap(([file]) => parse(file));

test("every era file exists and is linked from README", () => {
  const readme = readFileSync("README.md", "utf8");
  for (const [file] of eras) {
    assert.ok(existsSync(file), file);
    assert.ok(readme.includes(`](${file})`), `README does not link ${file}`);
  }
});

test("entries are in chronological order overall", () => {
  assert.ok(all.length > 0);
  for (let i = 1; i < all.length; i++) {
    assert.ok(all[i - 1].year <= all[i].year, `${all[i - 1].heading} > ${all[i].heading}`);
  }
});

test("every entry lies within its era file and scope up to 1900", () => {
  for (const [file, lo, hi] of eras) {
    for (const e of parse(file)) {
      assert.ok(e.year >= lo && e.year <= hi, `${e.heading} not in ${file}`);
      assert.ok(e.year <= 1900, e.heading);
    }
  }
});

test("every entry has region, date range, dating basis, summary, primary source", () => {
  for (const e of all) {
    for (const k of ["Region", "Date range", "Dating basis", "Summary", "Primary source"]) {
      assert.ok(e.fields[k] && e.fields[k].length > 0, `${e.heading}: missing ${k}`);
    }
  }
});

test("no secondary-source websites are cited", () => {
  for (const e of all) {
    assert.ok(!/MacTutor|Wikipedia|UNESCO/i.test(e.fields["Primary source"]), e.heading);
    for (const url of e.block.match(/https:\/\/[^\s)]+/g) ?? []) {
      assert.ok(!/mathshistory|wikipedia/i.test(url), `${e.heading}: ${url}`);
    }
  }
});

test("summaries contain no evaluative wording", () => {
  const banned = ["greatest", "genius", "revolutionary", "groundbreaking", "remarkable", "brilliant", "famous"];
  for (const e of all) {
    for (const w of banned) {
      assert.ok(!e.fields.Summary.toLowerCase().includes(w), `${e.heading}: ${w}`);
    }
  }
});

test("timeline and README are in English (no CJK characters)", () => {
  const cjk = /[぀-ヿ㐀-鿿]/;
  assert.ok(!cjk.test(readFileSync("README.md", "utf8")), "README.md");
  for (const [file] of eras) {
    assert.ok(!cjk.test(readFileSync(file, "utf8")), file);
  }
});

test("primary text directories use five-digit year prefixes and language subdirectories", () => {
  for (const name of readdirSync("texts")) {
    assert.match(name, /^(b\d{5}|\d{5})-[a-z0-9-]+$/, name);
    assert.ok(existsSync(`texts/${name}/README.md`), `${name}/README.md`);
    const langs = readdirSync(`texts/${name}`).filter((x) => statSync(`texts/${name}/${x}`).isDirectory());
    assert.ok(langs.length > 0, `${name}: no language directory`);
    for (const lang of langs) assert.match(lang, /^[a-z]{2,3}$/, `${name}/${lang}`);
  }
});
