import assert from "node:assert/strict";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const baseUrl = new URL(process.env.SEO_CHECK_BASE_URL || "http://localhost:4037");
const canonicalOrigin = new URL(
  process.env.SEO_CHECK_CANONICAL_ORIGIN || "https://rndtechnosoft.com",
).origin;

async function get(path, redirect = "follow") {
  return fetch(new URL(path, baseUrl), {
    redirect,
    signal: AbortSignal.timeout(15000),
  });
}

function getAttribute(tag, attribute) {
  const match = tag.match(new RegExp(`\\b${attribute}\\s*=\\s*["']([^"']*)["']`, "i"));
  return match?.[1];
}

function checkPageMetadata(path, html) {
  const title = html.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const descriptionTag = html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i)?.[0];
  const description = descriptionTag && getAttribute(descriptionTag, "content");
  const canonicalTag = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0];
  const canonical = canonicalTag && getAttribute(canonicalTag, "href");
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;

  assert.ok(title, `${path}: missing title`);
  assert.doesNotMatch(title, /&amp;amp;/i, `${path}: title contains a double-escaped ampersand`);
  assert.ok(description, `${path}: missing meta description`);
  assert.ok(canonical, `${path}: missing canonical URL`);
  assert.equal(new URL(canonical, baseUrl).origin, canonicalOrigin, `${path}: wrong canonical host`);
  assert.equal(h1Count, 1, `${path}: expected exactly one H1, found ${h1Count}`);
  assert.doesNotMatch(html, /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i, `${path}: unexpectedly noindex`);
}

const robotsResponse = await get("/robots.txt");
assert.equal(robotsResponse.status, 200, "/robots.txt must return 200");
assert.match(robotsResponse.headers.get("content-type") || "", /text\/plain/i, "/robots.txt must be text/plain");
const robots = await robotsResponse.text();
assert.match(robots, /User-agent:\s*\*/i, "robots.txt must define a rule for all crawlers");
assert.match(robots, /Disallow:\s*\/api\//i, "robots.txt must disallow API routes");
assert.ok(robots.includes(`${canonicalOrigin}/sitemap.xml`), "robots.txt must link to the canonical sitemap");

const sitemapResponse = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200, "/sitemap.xml must return 200");
const sitemap = await sitemapResponse.text();
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1]);
assert.ok(sitemapUrls.length > 0, "sitemap.xml must contain at least one URL");
assert.ok(sitemapUrls.every((url) => new URL(url).origin === canonicalOrigin), "sitemap contains a non-canonical host");
assert.ok(!sitemapUrls.some((url) => new URL(url).pathname.startsWith("/blogs")), "sitemap must not list legacy blog URLs");
assert.ok(!sitemapUrls.some((url) => /\/(astronaut-test|video-cursor-test)(\/|$)/.test(new URL(url).pathname)), "sitemap must not list test routes");

for (const [path, destination] of [
  ["/contact?seo-check=1", "/contact-us?seo-check=1"],
  ["/blogs?seo-check=1", "/insights?seo-check=1"],
  ["/blogs/sample-post?seo-check=1", "/insights/sample-post?seo-check=1"],
]) {
  const response = await get(path, "manual");
  assert.equal(response.status, 301, `${path} must redirect permanently with status 301`);
  assert.equal(new URL(response.headers.get("location"), baseUrl).pathname + new URL(response.headers.get("location"), baseUrl).search, destination);
}

const wwwResponse = await fetch(new URL("/about-us?seo-check=1", baseUrl), {
  headers: {
    host: "www.rndtechnosoft.com",
    "x-forwarded-host": "www.rndtechnosoft.com",
  },
  redirect: "manual",
  signal: AbortSignal.timeout(15000),
});
assert.equal(wwwResponse.status, 301, "www host must redirect permanently");
assert.equal(
  wwwResponse.headers.get("location"),
  "https://rndtechnosoft.com/about-us?seo-check=1",
  "www redirect must preserve path and query on the canonical host",
);

for (const path of ["/astronaut-test", "/video-cursor-test"]) {
  const response = await get(path, "manual");
  assert.equal(response.status, 404, `${path} must not be available in production`);
}

const pageUrls = [...new Set(sitemapUrls)].map((url) => new URL(new URL(url).pathname, baseUrl));
const failures = [];
for (let index = 0; index < pageUrls.length; index += 6) {
  const batch = await Promise.allSettled(
    pageUrls.slice(index, index + 6).map(async (url) => {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      assert.equal(response.status, 200, `${url.pathname}: expected 200, got ${response.status}`);
      checkPageMetadata(url.pathname, await response.text());
    }),
  );
  failures.push(...batch.filter((result) => result.status === "rejected").map((result) => result.reason));
}

assert.equal(
  failures.length,
  0,
  `SEO crawl failed:\n${failures.map((error) => error.message).join("\n")}`,
);

console.log(`SEO checks passed for ${pageUrls.length} sitemap URLs.`);
