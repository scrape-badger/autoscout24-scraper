#!/usr/bin/env bash
# List markets with the ScrapeBadger AutoScout24 Scraper API.
# Run:  SCRAPEBADGER_API_KEY=your_key bash examples/curl/markets.sh
# Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/markets

curl -sS --max-time 120 -G "https://scrapebadger.com/v1/autoscout24/markets" \
  -H "X-API-Key: $SCRAPEBADGER_API_KEY"
