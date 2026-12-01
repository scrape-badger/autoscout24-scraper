#!/usr/bin/env bash
# List makes, models and filters with the ScrapeBadger AutoScout24 Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/filters.sh
# Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/filters

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/autoscout24/filters" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY" \
  --data-urlencode 'market=de' \
  --data-urlencode 'make=bmw'
