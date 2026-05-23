"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Masonry from "react-masonry-css"
import { supabase } from "@/lib/supabase"
import "./events.css"

import "@fontsource/dm-serif-display"
import "@fontsource/plus-jakarta-sans"

type CulturalEvent = {
  id: number
  title: string
  venue_name: string
  image_url: string | null
  category: string | null
}


export default function EventsPage() {
  const [events, setEvents] =
    useState<CulturalEvent[]>([])

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .limit(100)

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
    <div className="page-container">

      {/* TOP BAR */}
      <header className="top-header">
        <div className="brand">
          PROJECT NAME
        </div>

        <nav className="nav-links">
  <a href="/events">Explorer</a>
  <a href="/map">Carte</a>
  <a href="#">Sauvegardés</a>
  <a href="#">Profil</a>
</nav>
      </header>

      {/* STRIPES */}
      <div className="stripe-bar">
  {Array.from({ length: 18 }).map((_, i) => {
    const colors = ["#B99CBB", "#C03410", "#F5C561"]
    return (
      <div
        key={i}
        className="stripe"
        style={{
          background: colors[i % 3],
          height: "8px",
          flex: 1,
        }}
      />
    )
  })}
</div>

      {/* CONTENT */}
      <div className="content-container">

        {/* SEARCH */}
        <div className="search-wrapper">
          <input
            className="search-bar"
            placeholder="Rechercher ..."
          />
        </div>

        {/* FILTERS */}
        <div className="filters">
          {[
            "Expo",
            "Musique",
            "Danse",
            "Littérature",
            "Théâtre",
          ].map((filter) => (
            <button
              key={filter}
              className="filter-pill"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* EVENTS */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="masonry-grid"
          columnClassName="masonry-grid-column"
        >
          {events.map((event) => {
            const category =
              event.category

            return (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                style={{
                  textDecoration: "none",
                }}
              >
                <div
                  className="event-card"
                  style={{
                    borderTop: `8px solid var(--${category})`,
                  }}
                >
                  <div className="image-wrapper">
                    <img
                      src={
                        event.image_url ||
                        "https://images.unsplash.com/photo-1518998053901-5348d3961a04"
                      }
                      alt={event.title}
                      className="event-image"
                    />
                  </div>

                  <div className="card-content">

                    <span
                      className={`event-tag ${category}`}
                    >
                      {category}
                    </span>

                    <h3 className="event-title">
                      {event.title}
                    </h3>

                    <p className="venue-name">
                      {event.venue_name}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </Masonry>
      </div>
    </div>
  )
}