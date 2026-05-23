import json
from pathlib import Path
from supabase import create_client, Client

# 🔑 REMPLACE avec tes infos
SUPABASE_URL = "https://nydmrgqceszxqkgjblmj.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55ZG1yZ3FjZXN6eHFrZ2pibG1qIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODA2NTQwNSwiZXhwIjoyMDkzNjQxNDA1fQ.nvzwqm6rHYnXpCgyO2Sjx6z8IegkH2CUZ8OLQtHgkIc"

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# chemins
PROJECT_ROOT = Path(__file__).resolve().parents[3]
CLEAN_PATH = PROJECT_ROOT / "data" / "clean_events.json"


def main():
    with open(CLEAN_PATH, "r", encoding="utf-8") as f:
        events = json.load(f)

    # insertion batch
    response = supabase.table("events").insert(events).execute()

    print("Insertion terminée ✅")
    print(response)


if __name__ == "__main__":
    main()