import {
  isVectorTile,
  type TileArchiveDetails,
} from "@workspace/geospatial/tile-archive"
import type { LayerSpecification, StyleSpecification } from "maplibre-gl"

// MapLibre canonical XYZ tile IDs stop at zoom 25.
export const maxPreviewTileZoom = 25

const palette = [
  "#157d82",
  "#225ccd",
  "#b54e22",
  "#8750a7",
  "#4b791d",
  "#a13c64",
]

export const tileLayerColor = (index: number) =>
  palette[index % palette.length]!

export const tileLayerKinds = ["fill", "line", "circle"] as const

export function tileArchiveStyle(
  details: TileArchiveDetails,
  url: string,
  dark: boolean
): StyleSpecification {
  const source = {
    tiles: [url],
    minzoom: details.minZoom,
    maxzoom: Math.min(details.maxZoom, maxPreviewTileZoom),
    bounds: details.bounds,
  }
  const layers: LayerSpecification[] = [
    {
      id: "background",
      type: "background",
      paint: { "background-color": dark ? "#202936" : "#edf2f5" },
    },
  ]
  if (!isVectorTile(details.format)) {
    layers.push({ id: "archive", type: "raster", source: "archive" })
    return {
      version: 8,
      sources: { archive: { ...source, type: "raster", tileSize: 512 } },
      layers,
    }
  }
  // Render all fills before lines and points so area layers cannot cover them.
  for (const type of tileLayerKinds) {
    for (const [index, name] of details.layers.entries()) {
      const color = tileLayerColor(index)
      const layer = {
        id: `${type}-${index}`,
        source: "archive",
        "source-layer": name,
      }
      if (type === "fill")
        layers.push({
          ...layer,
          type,
          filter: ["==", ["geometry-type"], "Polygon"],
          paint: {
            "fill-color": color,
            "fill-opacity": 0.3,
            "fill-outline-color": color,
          },
        })
      if (type === "line")
        layers.push({
          ...layer,
          type,
          filter: ["==", ["geometry-type"], "LineString"],
          paint: { "line-color": color, "line-width": 2.5 },
          layout: { "line-join": "round", "line-cap": "round" },
        })
      if (type === "circle")
        layers.push({
          ...layer,
          type,
          filter: ["==", ["geometry-type"], "Point"],
          paint: {
            "circle-color": color,
            "circle-radius": 5,
            "circle-stroke-color": "#fff",
            "circle-stroke-width": 1.25,
          },
        })
    }
  }
  return {
    version: 8,
    sources: {
      archive: {
        ...source,
        type: "vector",
        encoding: details.format === "MLT" ? "mlt" : "mvt",
      },
    },
    layers,
  }
}
