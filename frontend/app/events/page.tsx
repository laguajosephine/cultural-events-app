"use client"

/* IMPORTS */
import { useEffect, useState } from "react"
import Link from "next/link"
import Masonry from "react-masonry-css"
import { supabase } from "@/lib/supabase"
import "./events.css"

/* TYPES */
type Event = {
  id: number
  title: string
  venue_name: string
  image_url: string | null
  category: string | null
  price_type?: string | null
}

/* GRID BREAKPOINTS */
const breakpointColumns = {
  default: 5,
  1400: 4,
  1100: 3,
  800: 2,
  500: 1,
}

export default function EventsPage() {
  /* =========================
     STATES (OBLIGATOIREMENT ICI)
  ========================= */

  const [events, setEvents] = useState<Event[]>([])

  const [filtersOpen, setFiltersOpen] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [priceFilter, setPriceFilter] = useState<string | null>(null)

  /* =========================
     FETCH SUPABASE
  ========================= */

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .limit(100)

      if (data) setEvents(data as Event[])
    }

    fetchEvents()
  }, [])

  /* =========================
     FILTER LOGIC
  ========================= */

  const filtered = events.filter((event) => {
    if (
      categoryFilter &&
      event.category !== categoryFilter
    ) {
      return false
    }

    if (
      priceFilter &&
      event.price_type !== priceFilter
    ) {
      return false
    }

    return true
  })

  return (
    <div className="events-page">

      {/* TOP BAR */}
      <div className="topbar">
        <div className="logo">artempo</div>

        <div className="nav">
          <Link href="/events">Événements</Link>
          <span className="sep">|</span>
          <Link href="/map">Carte</Link>
          <span className="sep">|</span>
          <Link href="/lists">Mes listes</Link>
          <span className="sep">|</span>
          <Link href="/profile">Profil</Link>
        </div>
      </div>

      {/* STRIPES */}
      <div className="stripe stripe1" />
      <div className="stripe stripe2" />
      <div className="stripe stripe3" />

      {/* SEARCH */}
      <div className="search-bar">
        <input placeholder="Rechercher un événement..." />
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">

        <button
          className="filter-toggle"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          ⚙ Filtrer
        </button>

        <div className="quick-filters">

          <button
            className={`chip expo ${categoryFilter === "expo" ? "active" : ""}`}
            onClick={() =>
              setCategoryFilter(categoryFilter === "expo" ? null : "expo")
            }
          >
            Expo
          </button>

          <button
            className={`chip musique ${categoryFilter === "musique" ? "active" : ""}`}
            onClick={() =>
              setCategoryFilter(categoryFilter === "musique" ? null : "musique")
            }
          >
            Musique
          </button>

          <button
            className={`chip danse ${categoryFilter === "danse" ? "active" : ""}`}
            onClick={() =>
              setCategoryFilter(categoryFilter === "danse" ? null : "danse")
            }
          >
            Danse
          </button>

          <button
            className={`chip littérature ${categoryFilter === "littérature" ? "active" : ""}`}
            onClick={() =>
              setCategoryFilter(categoryFilter === "littérature" ? null : "littérature")
            }
          >
            Littérature
          </button>

          <button
            className={`chip théâtre ${categoryFilter === "théâtre" ? "active" : ""}`}
            onClick={() =>
              setCategoryFilter(categoryFilter === "théâtre" ? null : "théâtre")
            }
          >
            Théâtre
          </button>

        </div>
      </div>

      {/* FILTER PANEL */}
      {filtersOpen && (
        <div className="filter-panel">

          <div className="filter-group">
            <div className="filter-title">Prix</div>

            <button onClick={() => setPriceFilter(null)}>Tous</button>
            <button onClick={() => setPriceFilter("gratuit")}>Gratuit</button>
            <button onClick={() => setPriceFilter("payant")}>Payant</button>
          </div>

          <div className="filter-group">
            <div className="filter-title">Dates</div>

            <button>Aujourd’hui</button>
            <button>Cette semaine</button>
            <button>Ce mois-ci</button>
          </div>

        </div>
      )}

      {/* GRID */}
      <Masonry
        breakpointCols={breakpointColumns}
        className="masonry-grid"
        columnClassName="masonry-column"
      >
        {filtered.map((event) => (
          <Link key={event.id} href={`/events/${event.id}`}>
            <div className="card">

              {event.image_url && (
                <img
                  src={event.image_url}
                  className="card-img"
                />
              )}

              <div className="card-content">

                <span className={`tag ${event.category || "other"}`}>
                  {event.category}
                </span>

                <div className="card-title">
                  {event.title}
                </div>

                <div className="card-venue">
                  {event.venue_name}
                </div>

                {/* ACTIONS */}
               <div className="card-actions">

                <div className="actions-group">

                  <button className="action-btn like">
                    ♡
                  </button>

                  <button className="action-btn save">
                    🔖
                  </button>

                </div>

              </div>

              </div>
            </div>
          </Link>
        ))}
      </Masonry>

    </div>
  )
}