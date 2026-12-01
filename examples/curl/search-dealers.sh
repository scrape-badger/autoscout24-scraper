#!/usr/bin/env bash
# Search dealer cars near a postcode with the ScrapeBadger AutoScout24 Scraper API.
# The same search endpoint in Italy, limited to dealers within 50 km of a Milan
# postcode.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search-dealers.sh
# Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/search

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/autoscout24/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'make=bmw' \
  --data-urlencode 'model=x3' \
  --data-urlencode 'market=it' \
  --data-urlencode 'seller_type=dealer' \
  --data-urlencode 'fuel_type=hybrid_petrol' \
  --data-urlencode 'zip=20121' \
  --data-urlencode 'radius=50'
