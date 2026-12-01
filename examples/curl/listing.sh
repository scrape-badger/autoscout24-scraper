#!/usr/bin/env bash
# Get listing details with the ScrapeBadger AutoScout24 Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/listing.sh
# Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/listing

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/autoscout24/listing" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'listing_id=f082a659-ec07-415b-b007-ca367a92e50f' \
  --data-urlencode 'market=it'
