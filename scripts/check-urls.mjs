// Run after `npm run build`: fails if dist/ has non-canonical site URLs.
import { readdirSync, readFileSync } from "node:fs";

const errors = new Set();
const canonicals = new Set();
const locs = new Set();
const slashed = (path) => path.length > 1 && path.endsWith("/");

for (const file of readdirSync("dist", { recursive: true })) {
  if (!/\.(html|xml|txt|json)$/.test(file)) continue;
  const text = readFileSync(`dist/${file}`, "utf8");

  for (const [url] of text.matchAll(/https?:\/\/hemettowing\.com[^\s"'<>)]*/g))
    errors.add(`${file}: non-www ${url}`);

  for (const [url] of text.matchAll(/https:\/\/www\.hemettowing\.com[^\s"'<>)]*/g))
    if (slashed(new URL(url).pathname)) errors.add(`${file}: trailing slash ${url}`);

  for (const [, href] of text.matchAll(/href="(\/(?!\/)[^"]*)"/g))
    if (slashed(href.split(/[?#]/)[0])) errors.add(`${file}: internal href ${href}`);

  for (const [, url] of text.matchAll(/<link rel="canonical" href="([^"]*)"/g))
    canonicals.add(new URL(url).href);

  // sitemap-index.xml lists sitemaps, not pages
  if (/sitemap-\d+\.xml$/.test(file))
    for (const [, url] of text.matchAll(/<loc>([^<]*)<\/loc>/g)) locs.add(new URL(url).href);
}

if (!canonicals.size || !locs.size) errors.add("no canonicals or no sitemap URLs found");
for (const u of canonicals) if (!locs.has(u)) errors.add(`canonical not in sitemap: ${u}`);
for (const u of locs) if (!canonicals.has(u)) errors.add(`sitemap URL has no canonical: ${u}`);

if (errors.size) {
  console.error([...errors].join("\n"));
  console.error(`FAIL: ${errors.size} problems`);
  process.exit(1);
}
console.log(`PASS: ${canonicals.size} canonicals match ${locs.size} sitemap URLs`);
