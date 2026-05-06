import requests
import json
import os

# URL de l'API Paris
URL = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records?limit=50"

def fetch_events():
    response = requests.get(URL)

    if response.status_code != 200:
        print("Erreur lors de la requête :", response.status_code)
        return None

    data = response.json()
    return data


def save_events(data):
    # Crée le dossier data/ s'il n'existe pas
    os.makedirs("../../data", exist_ok=True)

    filepath = "../data/raw_events.json"

    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print(f"Données sauvegardées dans {filepath}")


if __name__ == "__main__":
    print("Récupération des événements...")
    
    events = fetch_events()

    if events:
        save_events(events)
        print("Terminé ✅")
    else:
        print("Aucune donnée récupérée ❌")