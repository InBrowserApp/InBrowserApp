import { useCallback, useMemo, useState } from "react"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Geometry } from "geojson"
import type { Messages } from "./client"
import { Inspector, type Selection } from "./inspector"
import { Toolbar, type Draft } from "./toolbar"
import {
  drawingGeometry,
  geometryParts,
  midpoint,
  replace,
  writeCollection,
  type Collection,
} from "./geometry"

type History = { past: Collection[]; current: Collection; future: Collection[] }

export function Editor({
  initial,
  filename,
  messages,
  lang,
}: Readonly<{
  initial: Collection
  filename: string
  messages: Messages
  lang: string
}>) {
  const [history, setHistory] = useState<History>({
    past: [],
    current: initial,
    future: [],
  })
  const [active, setActive] = useState<Selection>({
    feature: 0,
    part: 0,
    vertex: 0,
  })
  const [draft, setDraft] = useState<Draft>()
  const collection = history.current
  const featureIndex = Math.max(
    0,
    Math.min(active.feature, collection.features.length - 1)
  )
  const feature = collection.features[featureIndex]
  const parts = useMemo(
    () => geometryParts(feature?.geometry ?? null),
    [feature]
  )
  const partIndex = Math.max(0, Math.min(active.part, parts.length - 1))
  const part = parts[partIndex]
  const vertexIndex = Math.max(
    0,
    Math.min(active.vertex, (part?.points.length ?? 0) - 1)
  )
  const selection = {
    feature: featureIndex,
    part: partIndex,
    vertex: vertexIndex,
  }
  const currentPoint = part?.points[vertexIndex]
  const nextPoint =
    part?.points[vertexIndex + 1] ?? (part?.ring ? part.points[0] : undefined)
  const numbers = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const label = useCallback(
    (template: string, index: number) =>
      template.replace("{number}", numbers.format(index + 1)),
    [numbers]
  )

  const record = useCallback((features: Collection["features"]) => {
    setHistory(({ past, current }) => ({
      past: [...past, current],
      current: { ...current, bbox: undefined, features },
      future: [],
    }))
  }, [])

  function undo() {
    setHistory(({ past, current, future }) => ({
      past: past.slice(0, -1),
      current: past.at(-1)!,
      future: [current, ...future],
    }))
  }

  function redo() {
    setHistory(({ past, current, future }) => ({
      past: [...past, current],
      current: future[0]!,
      future: future.slice(1),
    }))
  }

  const selectFeature = useCallback(
    (index: number) => setActive({ feature: index, part: 0, vertex: 0 }),
    []
  )
  const updateGeometry = useCallback(
    (next: Geometry) => {
      if (!feature) return
      record(
        replace(collection.features, featureIndex, {
          ...feature,
          bbox: undefined,
          geometry: next,
        })
      )
    },
    [collection.features, feature, featureIndex, record]
  )

  const move = useCallback(
    (index: number, [lon, lat]: [number, number]) => {
      const point = part?.points[index]
      if (!part || !point) return
      if (point[0] !== lon || point[1] !== lat) {
        updateGeometry(
          part.update(
            replace(part.points, index, [lon, lat, ...point.slice(2)])
          )
        )
      }
      setActive({ feature: featureIndex, part: partIndex, vertex: index })
    },
    [featureIndex, part, partIndex, updateGeometry]
  )

  function insert() {
    if (!part || !currentPoint || !nextPoint) return
    const vertices = [...part.points]
    vertices.splice(vertexIndex + 1, 0, midpoint(currentPoint, nextPoint))
    updateGeometry(part.update(vertices))
    setActive({ ...selection, vertex: vertexIndex + 1 })
  }

  function remove() {
    if (!part) return
    updateGeometry(
      part.update(part.points.filter((_, index) => index !== vertexIndex))
    )
  }

  function addGeometry(geometry: Geometry) {
    record([
      ...collection.features,
      { type: "Feature", geometry, properties: {} },
    ])
    selectFeature(collection.features.length)
    setDraft(undefined)
  }

  function addPoint(point: [number, number]) {
    if (!draft) return
    if (draft.type === "point") {
      addGeometry(drawingGeometry("point", [point]))
      return
    }
    const previous = draft.points.at(-1)
    if (previous?.[0] !== point[0] || previous[1] !== point[1]) {
      setDraft({ ...draft, points: [...draft.points, point] })
    }
  }

  function download() {
    const stem = filename.replace(/\.(?:geojson|json)$/i, "") || "map"
    downloadBlob(
      new Blob([writeCollection(collection)], {
        type: "application/geo+json",
      }),
      `${stem}-edited.geojson`
    )
  }

  const vertices = useMemo(
    () =>
      (part &&
        !draft && {
          positions: part.points,
          label: (index: number) => label(messages.vertex, index),
          onSelect: (vertex: number) =>
            setActive({ feature: featureIndex, part: partIndex, vertex }),
          onMove: move,
        }) ||
      undefined,
    [part, draft, label, messages.vertex, featureIndex, partIndex, move]
  )

  const features: Collection["features"] = draft?.points.length
    ? [
        ...collection.features,
        {
          type: "Feature",
          geometry: drawingGeometry(draft.type, draft.points),
          properties: {},
        },
      ]
    : collection.features
  const highlight: [number, number] | undefined =
    currentPoint && !draft ? [currentPoint[0]!, currentPoint[1]!] : undefined
  return (
    <div className="grid min-w-0 gap-4">
      <Toolbar
        messages={messages}
        draft={draft}
        setDraft={setDraft}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        finish={addGeometry}
        undo={undo}
        redo={redo}
        download={download}
      />
      <div
        className={
          feature && !draft
            ? "grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]"
            : "grid min-w-0"
        }
      >
        <OfflineMap
          messages={messages}
          features={features}
          preserveView
          selected={
            draft
              ? draft.points.length
                ? features.length - 1
                : undefined
              : featureIndex
          }
          onSelect={draft ? undefined : selectFeature}
          onPosition={draft ? addPoint : undefined}
          vertices={vertices}
          highlight={highlight}
        />
        {feature && !draft && (
          <Inspector
            collection={collection}
            parts={parts}
            selection={selection}
            messages={messages}
            label={label}
            setSelection={setActive}
            onMove={move}
            canInsert={Boolean(nextPoint)}
            onInsert={insert}
            onRemove={remove}
            onDelete={() => {
              record(
                collection.features.filter((_, index) => index !== featureIndex)
              )
              selectFeature(Math.max(0, featureIndex - 1))
            }}
          />
        )}
      </div>
    </div>
  )
}
