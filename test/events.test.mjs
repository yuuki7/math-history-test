import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync("data/events.json", "utf8"));
const events = data.events;

test("events is a non-empty array", () => {
  assert.ok(Array.isArray(events) && events.length > 0);
});

test("ids are unique kebab-case", () => {
  const ids = events.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("events are sorted by year ascending", () => {
  for (let i = 1; i < events.length; i++) {
    assert.ok(events[i - 1].year <= events[i].year, `${events[i - 1].id} > ${events[i].id}`);
  }
});

test("every event has required fields and an https source permalink", () => {
  for (const e of events) {
    assert.ok(Number.isInteger(e.year), e.id);
    for (const k of ["year_label", "title", "region", "summary"]) {
      assert.ok(typeof e[k] === "string" && e[k].length > 0, `${e.id}.${k}`);
    }
    assert.ok(typeof e.source.name === "string" && e.source.name.length > 0, e.id);
    const u = new URL(e.source.url);
    assert.equal(u.protocol, "https:", e.id);
  }
});

test("year_label agrees with sign of year", () => {
  for (const e of events) {
    if (e.year < 0) assert.ok(e.year_label.includes("紀元前"), e.id);
    else assert.ok(!e.year_label.includes("紀元前"), e.id);
  }
});

test("scope is year <= 1900", () => {
  for (const e of events) assert.ok(e.year <= 1900, e.id);
});

test("every event has date_range and dating_basis", () => {
  for (const e of events) {
    assert.ok(typeof e.date_range === "string" && e.date_range.length > 0, e.id);
    assert.ok(typeof e.dating_basis === "string" && e.dating_basis.length > 0, e.id);
  }
});

test("summaries contain no evaluative wording", () => {
  const banned = ["偉大", "天才", "画期的", "革命的", "最大の", "最高の", "素晴らしい", "驚異的"];
  for (const e of events) {
    for (const w of banned) assert.ok(!e.summary.includes(w), `${e.id}: ${w}`);
  }
});
