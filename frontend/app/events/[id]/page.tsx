"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import "../events.css"

type Event = {
  id: number
  title: string
  venue_name: string
  image_url: string | null
  description: string | null
  category: string | null
  price_detail: string | null
  url: string | null
}

export default function EventPage() {
  const { id } = useParams()
  const [event, setEvent] = useState<Event | null>(null)

  useEffect(() => {
    async function fetchEvent() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("id", String(id))
        .single()

      if (data) setEvent(data as Event)
    }

    if (id) fetchEvent()
  }, [id])

  if (!event) return <div>Chargement...</div>

  return (
    <div className="events-page">

      {/* HEADER SIMPLE */}
      <div className="topbar">
        <div className="logo">Artempo</div>
      </div>

      {/* CONTENT */}
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: 20
      }}>

        {/* IMAGE SMALLER + EDITORIAL */}
        {event.image_url && (
          <img
            src={event.image_url}
            style={{
              width: "100%",
              maxHeight: 380,
              objectFit: "cover",
              borderRadius: 16,
              marginBottom: 20
            }}
          />
        )}

        <span className={`tag ${event.category || "other"}`}>
          {event.category}
        </span>

        <h1 style={{
          fontSize: 34,
          marginTop: 10,
          marginBottom: 10
        }}>
          {event.title}
        </h1>

        <p style={{ opacity: 0.7 }}>
          {event.venue_name}
        </p>

        <div
          style={{ marginTop: 20, lineHeight: 1.6 }}
          dangerouslySetInnerHTML={{
            __html: event.description || "",
          }}
        />

        {event.price_detail && (
          <p style={{ marginTop: 20 }}>
            💰 {event.price_detail}
          </p>
        )}

        {event.url && (
          <a
            href={event.url}
            target="_blank"
            style={{
              display: "inline-block",
              marginTop: 20,
              color: "#B53325",
              fontWeight: 600
            }}
          >
            Voir le site officiel →
          </a>
        )}

        {/* ACTIONS */}
        <div className="card-actions">

  <button className="action-btn">
    <span>♡</span>
  </button>

  <button className="action-btn">
    <span>🔖</span>
  </button>

</div>

      </div>
    </div>
  )
}