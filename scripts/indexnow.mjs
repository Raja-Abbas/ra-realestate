/**
 * Pushes every URL in the built sitemap to IndexNow (Bing, Yandex and other
 * participating engines). The key file is served from public/<KEY>.txt.
 *
 * Usage: node scripts/indexnow.mjs
 * Runs automatically as the npm "postbuild" step.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "ra-realestate.netlify.app";
const KEY = "5d5f42f378451a26f662a05270e5d21f";

let urls = [];
try {
  const xml = readFileSync(join(process.cwd(), "out", "sitemap.xml"), "utf-8");
  urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
} catch {
  console.log("IndexNow: out/sitemap.xml not found, skipping.");
  process.exit(0);
}

if (urls.length === 0) {
  console.log("IndexNow: no URLs found, skipping.");
  process.exit(0);
}

const body = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: urls,
});

try {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body,
  });
  console.log(`IndexNow: submitted ${urls.length} URLs (HTTP ${res.status})`);
  if (!res.ok) console.log(await res.text());
} catch (error) {
  console.log("IndexNow: submission failed, will retry next deploy:", error.message);
}
