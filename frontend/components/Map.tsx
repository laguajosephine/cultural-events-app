"use client"

import { useEffect } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

type CulturalEvent = {
  id: number
  title: string
  venue_name: string
  latitude: number | null
  longitude: number | null
}

export default function Map({ events }: { events: CulturalEvent[] }) {
  useEffect(() => {
    const map = L.map("map").setView([48.8566, 2.3522], 12)

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map)

    events.forEach((event) => {
      if (!event.latitude || !event.longitude) return

      L.marker([event.latitude, event.longitude])
        .addTo(map)
        .bindPopup(`<b>${event.title}</b><br/>${event.venue_name}`)
    })

    return () => {
      map.remove()
    }
  }, [events])

  return <div id="map" style={{ height: "100vh", width: "100%" }} />
}