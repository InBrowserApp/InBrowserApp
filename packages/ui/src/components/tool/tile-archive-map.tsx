import { useEffect, useRef, useState } from "react"
import {
  isVectorTile,
  type TileArchive,
} from "@workspace/geospatial/tile-archive"
import { Button } from "@workspace/ui/components/ui/button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  TileArchiveInspector,
  type TileDetailMessages,
  type TileSelection,
} from "./tile-archive-details"
import { Maximize2, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import {
  maxPreviewTileZoom,
  tileArchiveStyle,
  tileLayerKinds,
} from "@workspace/ui/lib/tile-archive-style"
import type { Map as TileMap } from "maplibre-gl"
import mapWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url"
import "maplibre-gl/dist/maplibre-gl.css"

export type TilePreviewMessages = Readonly<
  Record<
    | "map"
    | "loadingMap"
    | "mapUnavailable"
    | "zoomUnavailable"
    | "tileError"
    | "fit"
    | "zoomIn"
    | "zoomOut",
    string
  >
> &
  TileDetailMessages
let mapSequence = 0

function fitCoverage(
  map: TileMap,
  { bounds, center, minZoom, maxZoom }: TileArchive["details"]
) {
  if (bounds) map.fitBounds(bounds, { padding: 26, maxZoom, duration: 0 })
  else if (center)
    map.jumpTo({ center: [center[0], center[1]], zoom: center[2] })
  else map.jumpTo({ center: [0, 0], zoom: minZoom })
}

export function TileMapPreview({
  archive,
  messages: m,
  lang,
}: {
  archive: TileArchive
  messages: TilePreviewMessages
  lang: string
}) {
  const container = useRef<HTMLDivElement>(null)
  const mapRef = useRef<TileMap>(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<"mapUnavailable" | "tileError">()
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set())
  const [selected, setSelected] = useState<TileSelection>()
  const details = archive.details
  const vector = isVectorTile(details.format)
  const unsupportedZoom = details.minZoom > maxPreviewTileZoom

  useEffect(() => {
    if (unsupportedZoom) return
    const element = container.current!
    const protocol = `inbrowser-tiles-${++mapSequence}`
    let disposed = false
    let release: (() => void) | undefined
    void import("maplibre-gl")
      .then((module) => {
        if (disposed) return
        const { Map, addProtocol, removeProtocol, setWorkerUrl } = module
        setWorkerUrl(mapWorkerUrl)
        addProtocol(protocol, async ({ url }, controller) => {
          const [z, x, y] = new URL(url).pathname
            .slice(1)
            .split("/")
            .map(Number)
          const data = await archive.readTile(z!, x!, y!, controller.signal)
          controller.signal.throwIfAborted()
          return { data: data ?? new ArrayBuffer(0) }
        })
        release = () => removeProtocol(protocol)
        const map = new Map({
          container: element,
          style: tileArchiveStyle(
            details,
            `${protocol}://archive/{z}/{x}/{y}`,
            document.documentElement.classList.contains("dark")
          ),
          attributionControl: false,
          dragRotate: false,
          touchPitch: false,
          scrollZoom: false,
          renderWorldCopies: false,
          minZoom: details.minZoom,
          maxZoom: Math.min(maxPreviewTileZoom, details.maxZoom + 3),
        })
        mapRef.current = map
        release = () => {
          mapRef.current = null
          map.remove()
          removeProtocol(protocol)
        }
        map.touchZoomRotate.disableRotation()
        map.getCanvas().setAttribute("aria-label", m.map)
        if (details.center) {
          const [lon, lat, zoom] = details.center
          map.jumpTo({ center: [lon, lat], zoom })
        } else fitCoverage(map, details)
        map.on("load", () => setReady(true))
        map.on("error", () => setError("tileError"))
        if (vector)
          map.on("click", ({ point }) => {
            const feature = map
              .queryRenderedFeatures(point)
              .find((value) => value.sourceLayer)
            setSelected(
              feature
                ? {
                    layer: feature.sourceLayer!,
                    attributes: feature.properties,
                  }
                : undefined
            )
          })
      })
      .catch(() => {
        release?.()
        release = undefined
        if (!disposed) setError("mapUnavailable")
      })
    return () => {
      disposed = true
      release?.()
    }
  }, [archive, details, m.map, unsupportedZoom, vector])

  function toggleLayer(name: string, index: number) {
    const next = new Set(hidden)
    const show = next.delete(name)
    if (!show) {
      next.add(name)
      if (selected?.layer === name) setSelected(undefined)
    }
    for (const type of tileLayerKinds) {
      mapRef.current?.setLayoutProperty(
        `${type}-${index}`,
        "visibility",
        show ? "visible" : "none"
      )
    }
    setHidden(next)
  }

  return (
    <div className="grid min-w-0 gap-4">
      {!unsupportedZoom && error !== "mapUnavailable" && (
        <div className="relative isolate overflow-hidden rounded-xl border bg-muted">
          <div
            ref={container}
            dir="ltr"
            className="h-[clamp(20rem,48vh,30rem)] sm:h-[clamp(22rem,55vh,36rem)]"
          />
          {!ready && !error && (
            <div
              role="status"
              className="pointer-events-none absolute inset-0 grid place-content-center"
            >
              <div className="flex items-center gap-2 rounded-md bg-background px-3 py-2 text-sm">
                <Spinner aria-hidden="true" /> {m.loadingMap}
              </div>
            </div>
          )}
          <div className="absolute end-3 top-3 flex flex-col gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 shadow-sm sm:size-10"
              disabled={!ready}
              aria-label={m.zoomIn}
              title={m.zoomIn}
              onClick={() => mapRef.current?.zoomIn()}
            >
              <ZoomIn aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 shadow-sm sm:size-10"
              disabled={!ready}
              aria-label={m.zoomOut}
              title={m.zoomOut}
              onClick={() => mapRef.current?.zoomOut()}
            >
              <ZoomOut aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 shadow-sm sm:size-10"
              disabled={!ready}
              aria-label={m.fit}
              title={m.fit}
              onClick={() => fitCoverage(mapRef.current!, details)}
            >
              <Maximize2 aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
      {(unsupportedZoom || error) && (
        <Alert role="alert">
          <AlertDescription>
            {unsupportedZoom ? m.zoomUnavailable : m[error!]}
          </AlertDescription>
        </Alert>
      )}
      <TileArchiveInspector
        details={details}
        messages={m}
        lang={lang}
        ready={ready}
        hidden={hidden}
        selected={selected}
        onToggle={toggleLayer}
      />
    </div>
  )
}
