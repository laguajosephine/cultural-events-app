"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import "../events.css"

type Event = {
  id: number
  title: string
  venue_name: string
  image_url: string
  description: string
  category: string
}

export default function EventPage() {
  const { id } = useParams()
  const [event, setEvent] = useState<Event | null>(null)

  useEffect(() => {
    async function fetchEvent() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("id", id)
        .single()

      if (data) setEvent(data as Event)
    }

    if (id) fetchEvent()
  }, [id])

  if (!event) return <div>Chargement...</div>

  return (
    <div className="event-page">

      <div className="event-hero">
        <img src={event.image_url} />
      </div>

      <div className="event-content">

        <span className={`event-tag ${event.category}`}>
          {event.category}
        </span>

        <h1 className="event-title">
          {event.title}
        </h1>

        <p className="venue-name">
          {event.venue_name}
        </p>

        <div
          className="event-description"
          dangerouslySetInnerHTML={{
            __html: event.description || "",
          }}
        />

      </div>
    </div>
  )
}