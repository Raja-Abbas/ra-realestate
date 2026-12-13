import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const siteSource = readFileSync(join(process.cwd(), "src", "lib", "site.ts"), "utf8");
const match = siteSource.match(/gaMeasurementId:\s*"([^"]+)"/);
const gaId = match?.[1] ?? "";

if (!/^G-[A-Z0-9]{4,}$/.test(gaId)) {
  console.log(`inject-ga: no GA4 measurement ID configured, skipping.`);
  process.exit(0);
}

const snippet = `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${gaId}');
</script>`;

const outDir = join(process.cwd(), "out");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

let count = 0;
for (const file of walk(outDir)) {
  let html = readFileSync(file, "utf8");
  if (!html.includes("</head>")) continue;
  const headEnd = html.indexOf("</head>");
  const head = html.slice(0, headEnd);
  // Already has the literal snippet in <head>.
  if (head.includes(`googletagmanager.com/gtag/js?id=${gaId}`) && head.includes(`gtag('config','${gaId}')`)) continue;
  // Remove any previous injected snippet to avoid duplicates, then inject into <head>.
  html = html.replace(new RegExp(`<script async src="https://www\\.googletagmanager\\.com/gtag/js\\?id=${gaId}"></script>\\s*<script>[\\s\\S]*?gtag\\('config','${gaId}'\\);\\s*</script>\\s*`, "g"), "");
  html = html.replace("</head>", `${snippet}\n</head>`);
  writeFileSync(file, html);
  count++;
}

console.log(`inject-ga: injected ${gaId} into ${count} HTML file(s)`);