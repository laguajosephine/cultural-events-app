import json
from pathlib import Path

# chemins
PROJECT_ROOT = Path(__file__).resolve().parents[3]
RAW_PATH = PROJECT_ROOT / "data" / "raw_events.json"
CLEAN_PATH = PROJECT_ROOT / "data" / "clean_events.json"


# -------------------------
# DATE
# -------------------------
def parse_date(date_str):
    if not date_str:
        return None
    return date_str.split("T")[0]


# -------------------------
# TAGS SAFE PARSING
# -------------------------
def parse_tags(tags):
    if not tags:
        return ""

    if isinstance(tags, list):
        return " ".join(tags)

    return str(tags)


# -------------------------
# CATEGORY CLASSIFIER (SOURCE OF TRUTH)
# -------------------------
def classify_category(tags):
    if not tags:
        return "other"

    t = tags.lower()

    mapping = {
        "expo": [
            "expo", "exposition", "art", "galerie",
            "musée", "photographie", "contemporain"
        ],
        "musique": [
            "musique", "concert", "dj", "jazz",
            "rap", "electro", "classique", "opéra"
        ],
        "danse": [
            "danse", "ballet", "chorégraphie"
        ],
        "littérature": [
            "livre", "littérature", "poésie",
            "lecture", "roman"
        ],
        "théâtre": [
            "théâtre", "theatre", "spectacle",
            "pièce", "comédie"
        ]
    }

    for category, keywords in mapping.items():
        if any(k in t for k in keywords):
            return category

    return "autre"


# -------------------------
# CLEAN EVENT
# -------------------------
def clean_event(event):
    lat_lon = event.get("lat_lon") or {}

    return {
        "id": event.get("id"),
        "title": event.get("title_event") or event.get("title"),
        "description": event.get("description"),

        # SOURCE OF TRUTH
        "category": classify_category(
            parse_tags(event.get("qfap_tags"))
        ),

        "start_date": parse_date(event.get("date_start")),
        "end_date": parse_date(event.get("date_end")),

        "venue_name": event.get("address_name"),
        "city": event.get("address_city"),

        "latitude": lat_lon.get("lat"),
        "longitude": lat_lon.get("lon"),

        "price_type": event.get("price_type"),
        "price_detail": event.get("price_detail"),

        # IMPORTANT FIX
        "image_url": event.get("cover_url") or event.get("image_url"),

        "url": event.get("url"),
        "tags": parse_tags(event.get("qfap_tags"))
    }


# -------------------------
# MAIN
# -------------------------
def main():
    with open(RAW_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    events = data.get("results", [])

    cleaned = [clean_event(e) for e in events]

    with open(CLEAN_PATH, "w", encoding="utf-8") as f:
        json.dump(cleaned, f, ensure_ascii=False, indent=2)

    print(f"✅ {len(cleaned)} événements nettoyés")


if __name__ == "__main__":
    main()