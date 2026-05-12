"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

type CulturalEvent = {
  id: number
  title: string
  venue_name: string
  latitude: number | null
  longitude: number | null
}

export default function EventsPage() {
  const [events, setEvents] = useState<CulturalEvent[]>([])

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase.from("events").select("*")
      if (data) setEvents(data)
    }

    fetchEvents()
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>Events</h1>

      {events.map((e: any) => (
        <div key={e.id} style={{ marginBottom: 10 }}>
          <h3>{e.title}</h3>
          <p>{e.venue_name}</p>
        </div>
      ))}
    </div>
  )
}