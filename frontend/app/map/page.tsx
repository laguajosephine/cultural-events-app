"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

type CulturalEvent = {
  id: number
  title: string
  venue_name: string
  latitude: number | null
  longitude: number | null
}

const Map = dynamic(() => import("../../components/Map"), {
  ssr: false,
})

export default function MapPage() {
  const [events, setEvents] = useState<CulturalEvent[]>([])

  useEffect(() => {
    async function fetchEvents() {
      const { data } = await supabase.from("events").select("*")
      if (data) setEvents(data)
    }

    fetchEvents()
  }, [])

  return <Map events={events} />
}