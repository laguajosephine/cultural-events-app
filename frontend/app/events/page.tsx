"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Masonry from "react-masonry-css"
import "./events.css"

type CulturalEvent = {
  id: number
  title: string
  venue_name: string
  image_url: string | null
}

export default function EventsPage() {
  const [events, setEvents] = useState<CulturalEvent[]>([])

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .limit(50)

      if (data) {
        setEvents(data as CulturalEvent[])
      }
    }

    fetchEvents()
  }, [])

  const breakpointColumnsObj = {
    default: 4,
    1200: 3,
    768: 2,
    500: 1,
  }

  return (
    <div
      style={{
        background: "#FFF9F4",
        minHeight: "100vh",
        padding: "24px",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          fontWeight: 700,
          marginBottom: "24px",
          color: "#222",
        }}
      >
        Explore Culture
      </h1>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
          overflowX: "auto",
        }}
      >
        {[
          "Expositions",
          "Théâtre",
          "Danse",
          "Gratuit",
          "Aujourd'hui",
          "Cette semaine",
        ].map((filter) => (
          <button
            key={filter}
            style={{
              background: "#6C47FF",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "999px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="masonry-grid"
        columnClassName="masonry-grid-column"
      >
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              background: "white",
              borderRadius: "24px",
              overflow: "hidden",
              marginBottom: "20px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            <img
              src={
                event.image_url ||
                "https://images.unsplash.com/photo-1518998053901-5348d3961a04"
              }
              alt={event.title}
              style={{
                width: "100%",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "16px" }}>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  marginBottom: "8px",
                  color: "#222",
                }}
              >
                {event.title}
              </h3>

              <p
                style={{
                  color: "#666",
                  fontSize: "15px",
                }}
              >
                {event.venue_name}
              </p>
            </div>
          </div>
        ))}
      </Masonry>
    </div>
  )
}