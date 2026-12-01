// List makes, models and filters with the ScrapeBadger AutoScout24 Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/filters.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/filters

const params = new URLSearchParams({
  market: 'de',
  make: 'bmw',
});

const response = await fetch(`https://scrapebadger.com/v1/autoscout24/filters?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
