'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L, { type LatLngBounds, type LatLngTuple } from 'leaflet'
import type { Place } from '@/data/offices'
import 'leaflet/dist/leaflet.css'

const pin = (active: boolean) =>
  L.divIcon({
    className: '',
    iconSize: [34, 44],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
    html: `<svg width="34" height="44" viewBox="0 0 34 44" style="filter:drop-shadow(0 3px 3px rgba(0,0,0,.35));transition:transform .2s;transform:scale(${active ? 1.25 : 1});transform-origin:bottom">
      <path d="M17 1C8.2 1 1 8 1 16.7 1 28.5 17 43 17 43s16-14.5 16-26.3C33 8 25.8 1 17 1z" fill="#c8102e"/>
      <circle cx="17" cy="16.5" r="7.5" fill="#fff"/><circle cx="17" cy="16.5" r="4" fill="${active ? '#ff9a00' : '#e8bbd6'}"/>
    </svg>`,
  })

function FlyTo({ target, fitAll }: { target?: LatLngTuple; fitAll: LatLngBounds | null }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo(target, 9, { duration: 1.2 })
    else if (fitAll) map.flyToBounds(fitAll, { padding: [40, 40], duration: 1.2 })
  }, [target, fitAll, map])
  return null
}

// Interactive map of Najdah offices; `active` is the name of the office to zoom to.
type OfficeMapProps = {
  places: Place[]
  active?: string | null
  onSelect?: (name: string) => void
  className?: string
  zoom?: number
  center?: LatLngTuple
}

export default function OfficeMap({ places, active = null, onSelect, className = '', zoom = 6, center }: OfficeMapProps) {
  const selected = places.find((p) => p.name === active)
  const bounds = places.length > 1 ? L.latLngBounds(places.map((p) => p.coords)) : null

  return (
    <MapContainer
      center={center ?? places[0].coords}
      bounds={center ? undefined : (bounds ?? undefined)}
      boundsOptions={{ padding: [40, 40] }}
      zoom={zoom}
      scrollWheelZoom={false}
      className={className}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {places.map((p) => (
        <Marker
          key={p.name}
          position={p.coords}
          icon={pin(p.name === active)}
          title={`${p.label ?? p.name}: ${p.role ?? 'Field office'}`}
          alt={p.label ?? p.name}
          eventHandlers={{ click: () => onSelect?.(p.name) }}
        >
          <Popup>
            <strong>{p.label ?? p.name}</strong>
            <br />
            {p.role ?? 'Field office'}
          </Popup>
        </Marker>
      ))}
      <FlyTo target={selected?.coords} fitAll={active === null && bounds ? bounds : null} />
    </MapContainer>
  )
}
