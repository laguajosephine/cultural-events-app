from fastapi import FastAPI
from pathlib import Path
import json

app = FastAPI()

# Trouver la racine du projet
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Chemin vers les données
DATA_PATH = PROJECT_ROOT / "data" / "raw_events.json"


@app.get("/")
def root():
    return {"message": "API is running"}


@app.get("/events")
def get_events():
    if not DATA_PATH.exists():
        return {"error": "Data file not found"}

    with open(DATA_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    return data