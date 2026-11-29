#!/usr/bin/env node
// WCAG 2.x contrast check for the GeoLens reader's text/background pairs.
//
// Usage:
//   node design/contrast-check.mjs                 # checks app/styles.css
//   node design/contrast-check.mjs path/to/file.css
//
// Colour values are read from the stylesheet's `:root { … }` block (light theme)
// and `:root[data-theme="dark"] { … }` block (dark overrides), so the numbers
// always match the real tokens. Exits with code 1 if any pair is below 4.5:1.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const MIN_RATIO = 4.5; // WCAG AA, normal-size text

const here = dirname(fileURLToPath(import.meta.url));
const cssPath = resolve(process.argv[2] ?? resolve(here, "../app/styles.css"));
const css = readFileSync(cssPath, "utf8");

// Each pair: [label, text colour, background colour, where it is used].
// A colour is a token name (`--ink`), a hex value, or `token|#fallback` for
// files written before that token existed.
const PAIRS = [
  ["Ink on page background", "--ink", "--background", "Body copy, headings"],
  ["Ink on surface", "--ink", "--surface", "Cards, Quick Brief, nav, breaking label"],
  ["Muted on page background", "--muted", "--background", "Article summary, meta, captions"],
  ["Muted on surface", "--muted", "--surface", "Card summaries and dates"],
  ["Accent on page background", "--accent", "--background", "Eyebrows, links"],
  ["Accent on surface", "--accent", "--surface", "Active nav link, trending numbers"],
  ["Accent on accent wash", "--accent", "--accent-wash", "Synthetic preview label, pressed button"],
  ["Ink on accent wash", "--ink", "--accent-wash", "Verification note"],
  ["White on --secondary", "#ffffff", "--secondary", "Primary button"],
  ["White on secondary hover", "#ffffff", "--secondary-hover|#065c60", "Primary button on hover"],
  ["White on --breaking", "#ffffff", "--breaking", "Old red breaking label"],
  ["Tagline on masthead", "--on-masthead-muted|#d1dce6", "--masthead", "Tagline, footer text"],
  ["White on masthead", "--on-masthead", "--masthead", "Masthead links and brand"],
  ["Logo accent on masthead", "--logo-accent", "--masthead", "\"AI\" in the logo, masthead hover"],
  ["Timeline time", "--accent", "--background", "Dates in the article timeline"],
  ["Input placeholder", "--muted", "--surface", "Search placeholder text"],
];

function block(selectorPattern) {
  const match = css.match(new RegExp(selectorPattern + "\\s*\\{([^}]*)\\}"));
  if (!match) return {};
  const tokens = {};
  for (const [, name, value] of match[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    tokens[name] = value.trim();
  }
  return tokens;
}

const light = block("(?:^|\\})\\s*:root");
const dark = { ...light, ...block(':root\\[data-theme="dark"\\]') };

function resolveColour(spec, tokens) {
  const [primary, fallback] = spec.split("|");
  const value = primary.startsWith("--") ? tokens[primary] ?? fallback : primary;
  if (!value) return null;
  const hex = value.toLowerCase() === "white" ? "#ffffff" : value;
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex) ? hex : null;
}

function luminance(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

let failures = 0;
const rows = PAIRS.map(([label, text, bg, use]) => {
  const cells = [light, dark].map((tokens) => {
    const fg = resolveColour(text, tokens);
    const back = resolveColour(bg, tokens);
    if (!fg || !back) return { shown: "n/a", ok: true };
    const value = ratio(fg, back);
    const ok = value >= MIN_RATIO;
    if (!ok) failures += 1;
    return { shown: `${value.toFixed(2)}:1${ok ? "" : " FAIL"}`, ok };
  });
  return [label, cells[0].shown, cells[1].shown, use];
});

const headers = ["Pair", "Light", "Dark", "Used for"];
const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
const line = (cols) => cols.map((c, i) => c.padEnd(widths[i])).join("  ");
console.log(`Contrast check: ${cssPath}  (minimum ${MIN_RATIO}:1)\n`);
console.log(line(headers));
console.log(line(widths.map((w) => "-".repeat(w))));
rows.forEach((r) => console.log(line(r)));
console.log(failures ? `\n${failures} pair(s) below ${MIN_RATIO}:1` : `\nAll pairs pass ${MIN_RATIO}:1.`);
process.exitCode = failures ? 1 : 0;
