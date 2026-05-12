import json
from pathlib import Path
from datetime import datetime

# chemins
PROJECT_ROOT = Path(__file__).resolve().parents[3]
RAW_PATH = PROJECT_ROOT / "data" / "raw_events.json"
CLEAN_PATH = PROJECT_ROOT / "data" / "clean_events.json"


def parse_date(date_str):
    if not date_str:
        return None
    return date_str.split("T")[0]  # garde YYYY-MM-DD


def parse_tags(tags):
    if not tags:
        return []
    return [t.strip() for t in tags.split(";")]


def clean_event(event):
    return {
        "id": event.get("id"),
        "title": event.get("title_event") or event.get("title"),
        "description": event.get("description"),
        "category": parse_tags(event.get("qfap_tags")),
        "start_date": parse_date(event.get("date_start")),
        "end_date": parse_date(event.get("date_end")),
        "venue_name": event.get("address_name"),
        "city": event.get("address_city"),
        "latitude": event.get("lat_lon", {}).get("lat"),
        "longitude": event.get("lat_lon", {}).get("lon"),
        "price_type": event.get("price_type"),
        "price_detail": event.get("price_detail"),
        "image_url": event.get("cover_url"),
        "url": event.get("url"),
    }


def main():
    with open(RAW_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    events = data.get("results", [])

    cleaned = [clean_event(e) for e in events]

    with open(CLEAN_PATH, "w", encoding="utf-8") as f:
        json.dump(cleaned, f, ensure_ascii=False, indent=2)

    print(f"{len(cleaned)} événements nettoyés ✅")


if __name__ == "__main__":
    main()