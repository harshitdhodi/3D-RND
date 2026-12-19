#!/usr/bin/env node
/**
 * Automated SEO & HTML sanity check for CI.
 * Usage: BASE_URL=http://localhost:3000 node scripts/seo-check.mjs
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const ROUTES = ["/", "/about-us", "/services", "/industries", "/portfolio", "/insights", "/contact-us"];

let failures = 0;

async function checkRoute(route) {
  const url = `${BASE_URL}${route}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`[FAIL] ${route}: HTTP ${res.status}`);
    failures++;
    return;
  }

  const html = await res.text();

  // 1. One H1 per page
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    console.error(`[FAIL] ${route}: Expected 1 <h1>, found ${h1Matches.length}`);
    failures++;
  }

  // 2. Title & meta description
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (!titleMatch || titleMatch[1].trim().length < 10) {
    console.error(`[FAIL] ${route}: Missing or too short <title>`);
    failures++;
  }

  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  if (!descMatch || descMatch[1].trim().length < 30) {
    console.error(`[FAIL] ${route}: Missing or too short meta description`);
    failures++;
  }

  // 3. Canonical link
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) {
    console.error(`[FAIL] ${route}: Missing canonical link`);
    failures++;
  }

  // 4. Images have alt attribute
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const missingAlt = imgTags.filter((tag) => !/\balt=/i.test(tag));
  if (missingAlt.length > 0) {
    console.error(`[FAIL] ${route}: ${missingAlt.length} <img> tag(s) missing alt attribute`);
    failures++;
  }

  // 5. Valid JSON-LD schema
  const jsonLdMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdMatches.length === 0) {
    console.error(`[FAIL] ${route}: No JSON-LD structured data found`);
    failures++;
  } else {
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        console.error(`[FAIL] ${route}: Invalid JSON-LD syntax`);
        failures++;
      }
    }
  }

  console.log(`[OK] ${route}`);
}

async function main() {
  for (const route of ROUTES) {
    await checkRoute(route);
  }
  if (failures > 0) {
    console.error(`\nSEO check failed with ${failures} error(s).`);
    process.exit(1);
  }
  console.log("\nAll SEO checks passed!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
