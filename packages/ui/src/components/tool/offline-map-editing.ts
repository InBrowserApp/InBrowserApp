import { useEffect } from "react"
import type { LatLng, LeafletMouseEvent, Map as LeafletMap } from "leaflet"

export type MapPosition = [longitude: number, latitude: number]

type MapState = Readonly<{ leaflet: typeof import("leaflet"); map: LeafletMap }>

export type MapVertices = Readonly<{
  positions: readonly (readonly number[])[]
  label: (index: number) => string
  onSelect: (index: number) => void
  onMove: (index: number, point: MapPosition) => void
}>

function location(map: LeafletMap, point: LatLng): MapPosition {
  const { lng, lat } = map.wrapLatLng(point)
  return [lng, Math.max(-90, Math.min(90, lat))]
}

export function useOfflineMapEditing(
  state: MapState | undefined,
  onPosition: ((position: MapPosition) => void) | undefined,
  vertices: MapVertices | undefined
) {
  useEffect(() => {
    if (!state || !onPosition) return
    const { map } = state
    const click = (event: LeafletMouseEvent) =>
      onPosition(location(map, event.latlng))
    const container = map.getContainer()
    const keydown = (event: KeyboardEvent) => {
      if (event.target === container && event.key === "Enter") {
        event.preventDefault()
        onPosition(location(map, map.getCenter()))
      }
    }
    map.on("click", click)
    container.addEventListener("keydown", keydown)
    return () => {
      map.off("click", click)
      container.removeEventListener("keydown", keydown)
    }
  }, [state, onPosition])

  useEffect(() => {
    if (!state || !vertices) return
    const { leaflet, map } = state
    const icon = leaflet.divIcon({
      className: "offline-map-vertex",
      iconSize: [18, 18],
    })
    const layer = leaflet.layerGroup().addTo(map)
    vertices.positions.forEach(([lon, lat], index) => {
      const title = vertices.label(index)
      const marker = leaflet
        .marker([lat!, lon!], { icon, title, draggable: true, keyboard: false })
        .on("click", () => vertices.onSelect(index))
        .addTo(layer)
      marker.on("dragend", () =>
        vertices.onMove(index, location(map, marker.getLatLng()))
      )
    })
    return () => {
      layer.remove()
    }
  }, [state, vertices])
}
