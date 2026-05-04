import { useEffect, useMemo, useState } from 'react'
import { MARINGA_CENTER } from '../lib/googleMapsConfig'

const toRad = (deg) => (deg * Math.PI) / 180

const metersToLatLngDelta = (metersNorth, metersEast, latitude) => {
  const latDelta = metersNorth / 111320
  const lngDelta = metersEast / (111320 * Math.cos(toRad(latitude)))
  return { latDelta, lngDelta }
}

const createInitialBuses = () => {
  const baseLat = MARINGA_CENTER.lat
  const baseLng = MARINGA_CENTER.lng

  return [
    {
      id: 'BUS-101',
      line: '101 - Centro / UEM',
      color: '#3b82f6',
      angle: 0,
      speedMps: 7.5,
      radiusMeters: 1400,
      center: { lat: baseLat + 0.004, lng: baseLng - 0.006 },
      lat: baseLat + 0.004,
      lng: baseLng - 0.006,
    },
    {
      id: 'BUS-202',
      line: '202 - Terminal / Zona 7',
      color: '#10b981',
      angle: 2.1,
      speedMps: 6.2,
      radiusMeters: 1000,
      center: { lat: baseLat - 0.003, lng: baseLng + 0.002 },
      lat: baseLat - 0.003,
      lng: baseLng + 0.002,
    },
    {
      id: 'BUS-303',
      line: '303 - Hospital / Centro',
      color: '#f59e0b',
      angle: 4.2,
      speedMps: 8.1,
      radiusMeters: 1700,
      center: { lat: baseLat + 0.0015, lng: baseLng + 0.008 },
      lat: baseLat + 0.0015,
      lng: baseLng + 0.008,
    },
  ]
}

export function useSimulatedBuses(enabled) {
  const [buses, setBuses] = useState(createInitialBuses)

  useEffect(() => {
    if (!enabled) return

    const interval = setInterval(() => {
      setBuses((prevBuses) =>
        prevBuses.map((bus) => {
          const angularSpeed = bus.speedMps / bus.radiusMeters
          const nextAngle = bus.angle + angularSpeed

          const north = Math.sin(nextAngle) * bus.radiusMeters
          const east = Math.cos(nextAngle) * bus.radiusMeters
          const { latDelta, lngDelta } = metersToLatLngDelta(
            north,
            east,
            bus.center.lat,
          )

          return {
            ...bus,
            angle: nextAngle,
            lat: bus.center.lat + latDelta,
            lng: bus.center.lng + lngDelta,
          }
        }),
      )
    }, 1200)

    return () => clearInterval(interval)
  }, [enabled])

  const busesWithStatus = useMemo(
    () =>
      buses.map((bus) => ({
        ...bus,
        status: enabled ? 'online' : 'paused',
      })),
    [buses, enabled],
  )

  return busesWithStatus
}
