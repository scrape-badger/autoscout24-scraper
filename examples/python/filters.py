"""List makes, models and filters with the ScrapeBadger AutoScout24 Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/filters.py
Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/filters
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/autoscout24/filters",
    headers={"X-API-Key": API_KEY},
    params={
        "market": "de",
        "make": "bmw",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
