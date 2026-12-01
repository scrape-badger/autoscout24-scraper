"""Get listing details with the ScrapeBadger AutoScout24 Scraper API.

Run:  SCRAPEBADGER_API_KEY=your_key python examples/python/listing.py
Docs: https://docs.scrapebadger.com/api-reference/endpoint/autoscout24/listing
"""

import json
import os

import requests

API_KEY = os.environ["SCRAPEBADGER_API_KEY"]

response = requests.get(
    "https://scrapebadger.com/v1/autoscout24/listing",
    headers={"X-API-Key": API_KEY},
    params={
        "listing_id": "f082a659-ec07-415b-b007-ca367a92e50f",
        "market": "it",
    },
    timeout=120,
)
response.raise_for_status()
print(json.dumps(response.json(), indent=2, ensure_ascii=False))
