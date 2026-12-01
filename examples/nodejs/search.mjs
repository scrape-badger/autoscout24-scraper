// Search vehicles with the ScrapeBadger AutoScout24 Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/search

const params = new URLSearchParams({
  make: 'volkswagen',
  model: 'golf',
  market: 'de',
  year_min: '2020',
  mileage_max: '80000',
  sort_by: 'price_asc',
});

const response = await fetch(`https://scrapebadger.com/v1/autoscout24/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
