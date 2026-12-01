// Search dealer cars near a postcode with the ScrapeBadger AutoScout24 Scraper API.
//
// The same search endpoint in Italy, limited to dealers within 50 km of a Milan
// postcode.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/search-dealers.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/search

const params = new URLSearchParams({
  make: 'bmw',
  model: 'x3',
  market: 'it',
  seller_type: 'dealer',
  fuel_type: 'hybrid_petrol',
  zip: '20121',
  radius: '50',
});

const response = await fetch(`https://scrapebadger.com/v1/autoscout24/search?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
