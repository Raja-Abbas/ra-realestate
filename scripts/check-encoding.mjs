#!/usr/bin/env node
/**
 * Fails when a source file contains Windows-1252 mojibake (UTF-8 bytes that
 * were re-read as CP1252, e.g. "ٹیوشن" -> "Ù¹ÛŒÙˆØ´Ù†").
 *
 * How it detects it: any run of characters that are CP1252-encodable is mapped
 * back to the bytes it stands for and re-read as UTF-8. Legitimate text never
 * survives that round trip unchanged, but genuine mojibake decodes cleanly back
 * into the original characters. That keeps real em-dashes, curly quotes and
 * Urdu out of the report while catching the corruption.
 *
 * Usage:
 *   node scripts/check-encoding.mjs           # scan src/ and scripts/
 *   node scripts/check-encoding.mjs --built   # also scan rendered html in out/
 */

import { readFileSync, readdirSync } from "node:fs";
import { join, relative, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SELF = fileURLToPath(import.meta.url);
const ROOT = join(dirname(SELF), "..");
// CP1252 codepoints for bytes 0x80-0x9F. Built from numeric codepoints so this
// file stays pure ASCII and cannot itself be a mojibake false positive.
const HIGH = new Map([
  [0x20ac, 0x80], [0x201a, 0x82], [0x0192, 0x83], [0x201e, 0x84], [0x2026, 0x85],
  [0x2020, 0x86], [0x2021, 0x87], [0x02c6, 0x88], [0x2030, 0x89], [0x0160, 0x8a],
  [0x2039, 0x8b], [0x0152, 0x8c], [0x017d, 0x8e], [0x2018, 0x91], [0x2019, 0x92],
  [0x201c, 0x93], [0x201d, 0x94], [0x2022, 0x95], [0x2013, 0x96], [0x2014, 0x97],
  [0x02dc, 0x98], [0x2122, 0x99], [0x0161, 0x9a], [0x203a, 0x9b], [0x0153, 0x9c],
  [0x017e, 0x9e], [0x0178, 0x9f],
]);

const byteFor = (cp) => (cp <= 0xff ? cp : HIGH.get(cp));

function walk(dir, out = []) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (/^(node_modules|\.git|\.next|out|\.netlify|coverage)$/.test(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const SOURCE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".json"]);

/**
 * Returns the first mojibake sequence on a line, or null when the line is clean.
 *
 * Walks byte by byte instead of decoding the whole line at once: real corrupted
 * lines mix valid and invalid sequences, and decoding all-or-nothing would let
 * a single bad byte hide every genuine finding on that line. Each maximal valid
 * UTF-8 sequence is decoded on its own and compared against the characters that
 * produced it.
 */
function scanLine(line) {
  const chars = [...line];
  const bytes = chars.map((ch) => byteFor(ch.codePointAt(0)));
  let best = null;

  let i = 0;
  while (i < chars.length) {
    if (bytes[i] === undefined) {
      i++;
      continue;
    }
    // Collect the maximal run of CP1252-encodable characters.
    let end = i;
    while (end < chars.length && bytes[end] !== undefined) end++;

    for (let k = i; k < end; ) {
      const lead = bytes[k];
      let len = 0;
      if (lead >= 0xc2 && lead <= 0xdf) len = 2;
      else if (lead >= 0xe0 && lead <= 0xef) len = 3;
      else if (lead >= 0xf0 && lead <= 0xf4) len = 4;

      if (len > 0 && k + len <= end) {
        let valid = true;
        for (let m = 1; m < len; m++) {
          if ((bytes[k + m] & 0xc0) !== 0x80) {
            valid = false;
            break;
          }
        }
        if (valid) {
          const seq = Buffer.from(bytes.slice(k, k + len));
          const src = chars.slice(k, k + len).join("");
          let decoded = null;
          try {
            decoded = new TextDecoder("utf-8", { fatal: true }).decode(seq);
          } catch {
            decoded = null;
          }
          // A genuine character that survives the round trip is not mojibake.
          if (decoded !== null && decoded !== src && !best) {
            best = { found: src, decoded };
          }
          k += len;
          continue;
        }
      }
      k++;
    }
    i = end;
  }
  return best;
}

const targets = [];
for (const f of walk(join(ROOT, "src"))) {
  if (SOURCE_EXT.has(extname(f))) targets.push(f);
}
for (const f of walk(join(ROOT, "scripts"))) {
  if (SOURCE_EXT.has(extname(f)) && f !== SELF) targets.push(f);
}

if (process.argv.includes("--built")) {
  for (const f of walk(join(ROOT, "out"))) {
    if (extname(f) === ".html") targets.push(f);
  }
}

const problems = [];
for (const file of targets) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  text.split(/\r?\n/).forEach((line, i) => {
    const hit = scanLine(line);
    if (hit) problems.push({ file: relative(ROOT, file), line: i + 1, ...hit });
  });
}

const scope = process.argv.includes("--built") ? "src, scripts and out/**/*.html" : "src and scripts";
console.log(`Encoding check (${scope}): scanned ${targets.length} file(s).`);

if (problems.length === 0) {
  console.log("OK - no mojibake found.");
  process.exit(0);
}

console.error(`\nFAIL - found ${problems.length} line(s) with Windows-1252 mojibake:\n`);
for (const p of problems) {
  console.error(`  ${p.file}:${p.line}`);
  console.error(`    broken : ${p.found}`);
  console.error(`    meant  : ${p.decoded}`);
}
console.error(
  `\nThese lines hold UTF-8 bytes that were written out as Windows-1252.\n` +
    `Rewrite them as UTF-8. On Windows PowerShell, do NOT use Set-Content,\n` +
    `Out-File, or array indexing - they re-encode and cause exactly this.\n` +
    `Use a UTF-8 aware editor or a Node script instead.`
);
process.exit(1);