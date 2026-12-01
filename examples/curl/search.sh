#!/usr/bin/env bash
# Search vehicles with the ScrapeBadger AutoScout24 Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/search.sh
# Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/search

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/autoscout24/search" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'make=volkswagen' \
  --data-urlencode 'model=golf' \
  --data-urlencode 'market=de' \
  --data-urlencode 'year_min=2020' \
  --data-urlencode 'mileage_max=80000' \
  --data-urlencode 'sort_by=price_asc'
