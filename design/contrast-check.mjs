#!/usr/bin/env node
// WCAG 2.x contrast check for GeoLens colour pairs.
//
// Usage:
//   node design/contrast-check.mjs                    # the reader app: app/styles.css
//   node design/contrast-check.mjs design/tokens.css  # the design tokens
//   node design/contrast-check.mjs path/to/file.css   # any file in either format
//
// Colours are read from the file's `:root { … }` block (light theme) and its
// `[data-theme="dark"] { … }` block (dark overrides), so the numbers always match
// the real values. A file that defines `--color-text` is checked against the
// design-token pairs; otherwise the reader-app pairs are used.
// Normal text needs 4.5:1; large text (headings, 24px+ or 19px+ bold) needs 3:1.
// Exits with code 1 if any pair is below its minimum.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const NORMAL = 4.5;
const LARGE = 3;

const here = dirname(fileURLToPath(import.meta.url));
const cssPath = resolve(process.argv[2] ?? resolve(here, "../app/styles.css"));
const css = readFileSync(cssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

// Each pair: [label, text colour, background colour, where it is used, minimum ratio].
// A colour is a token name (`--ink`), a hex value, or `token|#fallback` for
// files written before that token existed.
const APP_PAIRS = [
  ["Ink on page background", "--ink", "--background", "Body copy, headings", NORMAL],
  ["Ink on surface", "--ink", "--surface", "Cards, Quick Brief, nav, breaking label", NORMAL],
  ["Muted on page background", "--muted", "--background", "Article summary, meta, captions", NORMAL],
  ["Muted on surface", "--muted", "--surface", "Card summaries and dates", NORMAL],
  ["Accent on page background", "--accent", "--background", "Eyebrows, links", NORMAL],
  ["Accent on surface", "--accent", "--surface", "Active nav link, trending numbers", NORMAL],
  ["Accent on accent wash", "--accent", "--accent-wash", "Synthetic preview label, pressed button", NORMAL],
  ["Ink on accent wash", "--ink", "--accent-wash", "Verification note", NORMAL],
  ["White on --secondary", "#ffffff", "--secondary", "Primary button", NORMAL],
  ["White on secondary hover", "#ffffff", "--secondary-hover|#065c60", "Primary button on hover", NORMAL],
  ["White on --breaking", "#ffffff", "--breaking", "Old red breaking label", NORMAL],
  ["Tagline on masthead", "--on-masthead-muted|#d1dce6", "--masthead", "Tagline, footer text", NORMAL],
  ["White on masthead", "--on-masthead", "--masthead", "Masthead links and brand", NORMAL],
  ["Logo accent on masthead", "--logo-accent", "--masthead", "\"AI\" in the logo, masthead hover", NORMAL],
  ["Timeline time", "--accent", "--background", "Dates in the article timeline", NORMAL],
  ["Input placeholder", "--muted", "--surface", "Search placeholder text", NORMAL],
];

const TOKEN_PAIRS = [
  ["Body text on page", "--color-text", "--color-bg", "Body copy", NORMAL],
  ["Body text on surface", "--color-text", "--color-surface", "Cards, Quick Brief box", NORMAL],
  ["Heading on page", "--color-primary", "--color-bg", "Headings (large text)", LARGE],
  ["Button text on primary", "--color-on-primary", "--color-primary", "Primary button", NORMAL],
  ["Text on accent", "--color-on-accent", "--color-accent", "Accent-filled button or badge", NORMAL],
  ["Accent link on page", "--color-accent", "--color-bg", "Links, active nav tab", NORMAL],
  ["Accent link on surface", "--color-accent", "--color-surface", "Links inside cards", NORMAL],
  ["Accent on tint", "--color-accent", "--color-tint", "Info alert title", NORMAL],
  ["Body text on tint", "--color-text", "--color-tint", "Info alert text", NORMAL],
  ["Muted on page", "--color-text-muted", "--color-bg", "Dates, captions, metadata", NORMAL],
  ["Muted on surface", "--color-text-muted", "--color-surface", "Card dates, input hints", NORMAL],
  ["Error text on page", "--color-error", "--color-bg", "Form error message", NORMAL],
  ["Error text on surface", "--color-error", "--color-surface", "Error inside a card or form", NORMAL],
  ["Confirmed on its tint", "--color-success", "--color-success-bg", "✓ Confirmed badge", NORMAL],
  ["Disputed on its tint", "--color-warning", "--color-warning-bg", "⚠ Disputed badge", NORMAL],
  ["Error on its tint", "--color-error", "--color-error-bg", "Error alert", NORMAL],
  ["Body text on error tint", "--color-text", "--color-error-bg", "Error alert body text", NORMAL],
  ["Unverified/Unknown on its tint", "--color-neutral-status", "--color-neutral-status-bg", "? Unverified / – Unknown badge", NORMAL],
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
const dark = { ...light, ...block('(?::root)?\\[data-theme="dark"\\]') };
const PAIRS = "--color-text" in light ? TOKEN_PAIRS : APP_PAIRS;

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
const rows = PAIRS.map(([label, text, bg, use, min]) => {
  const cells = [light, dark].map((tokens) => {
    const fg = resolveColour(text, tokens);
    const back = resolveColour(bg, tokens);
    if (!fg || !back) return "n/a";
    const value = ratio(fg, back);
    if (value < min) failures += 1;
    return `${value.toFixed(2)}:1 ${value >= min ? "pass" : "FAIL"}`;
  });
  return [label, cells[0], cells[1], `${min}:1`, use];
});

const headers = ["Pair", "Light", "Dark", "Needs", "Used for"];
const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
const line = (cols) => cols.map((c, i) => c.padEnd(widths[i])).join("  ");
console.log(`Contrast check: ${cssPath}`);
console.log(`Pairs: ${PAIRS === TOKEN_PAIRS ? "design tokens" : "reader app"} · normal text ${NORMAL}:1, large text ${LARGE}:1\n`);
console.log(line(headers));
console.log(line(widths.map((w) => "-".repeat(w))));
rows.forEach((r) => console.log(line(r)));
console.log(failures ? `\n${failures} result(s) below the minimum.` : "\nAll pairs pass.");
process.exitCode = failures ? 1 : 0;
