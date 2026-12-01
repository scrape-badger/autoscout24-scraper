// Get listing details with the ScrapeBadger AutoScout24 Scraper API.
//
// Run:  SCRAPEBADGER_API_KEY=your_key node examples/nodejs/listing.mjs  (Node.js 18+)
// Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/listing

const params = new URLSearchParams({
  listing_id: 'f082a659-ec07-415b-b007-ca367a92e50f',
  market: 'it',
});

const response = await fetch(`https://scrapebadger.com/v1/autoscout24/listing?${params}`, {
  headers: { 'X-API-Key': process.env.SCRAPEBADGER_API_KEY },
  signal: AbortSignal.timeout(120000),
});
if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}
console.log(JSON.stringify(await response.json(), null, 2));
