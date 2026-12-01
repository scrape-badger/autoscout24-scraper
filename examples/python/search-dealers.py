"""Search dealer cars near a postcode with the ScrapeBadger AutoScout24 Scraper API.

The same search endpoint in Italy, limited to dealers within 50 km of a Milan postcode.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/search-dealers.py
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
        "make": "bmw",
        "model": "x3",
        "market": "it",
        "seller_type": "dealer",
        "fuel_type": "hybrid_petrol",
        "zip": "20121",
        "radius": 50,
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
