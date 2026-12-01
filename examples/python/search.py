"""Search vehicles with the ScrapeBadger AutoScout24 Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search.py
Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/search
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/autoscout24/search",
    headers={"X-API-Key": API_KEY},
    params={
        "make": "volkswagen",
        "model": "golf",
        "market": "de",
        "year_min": 2020,
        "mileage_max": 80000,
        "sort_by": "price_asc",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
