/**
 * Submits every URL in the built sitemap to IndexNow (Bing/Yandex and
 * participating engines). Runs automatically as npm postbuild, which runs on
 * every local/Netlify build (including Git-push deploys).
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "ra-realestate.netlify.app";
const KEY = "f2425795a2681cb42e0e6e4e5a3cbc98";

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

const endpoints = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
];

for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body,
    });
    console.log(`IndexNow: submitted ${urls.length} URLs to ${endpoint} (HTTP ${res.status})`);
    if (!res.ok) console.log(await res.text());
  } catch (error) {
    console.log(`IndexNow: ${endpoint} failed (will retry next deploy):`, error.message);
  }
}
