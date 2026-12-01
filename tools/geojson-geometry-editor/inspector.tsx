import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2 } from "@workspace/ui/icons"
import type { Position } from "geojson"
import type { Collection, geometryParts } from "./geometry"
import type { Messages } from "./client"

export type Selection = { feature: number; part: number; vertex: number }

const selectStyle =
  "min-h-10 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"

function Coordinates({
  point,
  messages,
  onMove,
}: Readonly<{
  point: Position
  messages: Messages
  onMove: (point: [number, number]) => void
}>) {
  const [fields, setFields] = useState({
    point,
    longitude: String(point[0]),
    latitude: String(point[1]),
  })
  const [invalid, setInvalid] = useState(false)
  if (fields.point !== point) {
    setInvalid(false)
    setFields({
      point,
      longitude: String(point[0]),
      latitude: String(point[1]),
    })
  }
  const { longitude, latitude } = fields
  return (
    <form
      className="grid gap-3"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        const lon = longitude.trim() ? Number(longitude) : Number.NaN
        const lat = latitude.trim() ? Number(latitude) : Number.NaN
        if (
          !Number.isFinite(lon) ||
          !Number.isFinite(lat) ||
          Math.abs(lon) > 180 ||
          Math.abs(lat) > 90
        ) {
          setInvalid(true)
          return
        }
        setInvalid(false)
        onMove([lon, lat])
      }}
    >
      <div className="grid grid-cols-2 gap-2">
        <label className="grid min-w-0 gap-1.5 text-sm">
          {messages.longitude}
          <Input
            value={longitude}
            onChange={(event) =>
              setFields({ ...fields, longitude: event.target.value })
            }
            type="number"
            step="any"
            dir="ltr"
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          {messages.latitude}
          <Input
            value={latitude}
            onChange={(event) =>
              setFields({ ...fields, latitude: event.target.value })
            }
            type="number"
            step="any"
            dir="ltr"
          />
        </label>
      </div>
      {invalid && (
        <p role="status" className="text-xs text-destructive">
          {messages.invalidPosition}
        </p>
      )}
      <Button type="submit" variant="outline">
        {messages.apply}
      </Button>
    </form>
  )
}

export function Inspector({
  collection,
  parts,
  selection,
  messages,
  label,
  setSelection,
  onMove,
  canInsert,
  onInsert,
  onRemove,
  onDelete,
}: Readonly<{
  collection: Collection
  parts: ReturnType<typeof geometryParts>
  selection: Selection
  messages: Messages
  label: (template: string, index: number) => string
  setSelection: (selection: Selection) => void
  onMove: (index: number, point: [number, number]) => void
  canInsert: boolean
  onInsert: () => void
  onRemove: () => void
  onDelete: () => void
}>) {
  const part = parts[selection.part]
  const point = part?.points[selection.vertex]

  return (
    <Card className="min-w-0">
      <CardContent className="grid gap-4">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {messages.selectFeature}
          <select
            className={selectStyle}
            value={selection.feature}
            onChange={(event) =>
              setSelection({
                feature: Number(event.target.value),
                part: 0,
                vertex: 0,
              })
            }
          >
            {collection.features.map(({ geometry, properties, id }, index) => {
              const name =
                typeof properties?.name === "string" ? properties.name : id
              return (
                <option key={index} value={index} dir="auto">
                  {name || label(messages.feature, index)}
                  {geometry ? ` · ${geometry.type}` : ""}
                </option>
              )
            })}
          </select>
        </label>
        {parts.length > 1 && (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {messages.selectPart}
            <select
              className={selectStyle}
              value={selection.part}
              onChange={(event) =>
                setSelection({
                  ...selection,
                  part: Number(event.target.value),
                  vertex: 0,
                })
              }
            >
              {parts.map((_, index) => (
                <option key={index} value={index}>
                  {label(messages.part, index)}
                </option>
              ))}
            </select>
          </label>
        )}
        {point && part ? (
          <>
            {part.points.length > 1 && (
              <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                {messages.selectVertex}
                <select
                  className={selectStyle}
                  value={selection.vertex}
                  onChange={(event) =>
                    setSelection({
                      ...selection,
                      vertex: Number(event.target.value),
                    })
                  }
                >
                  {part.points.map((_, index) => (
                    <option key={index} value={index}>
                      {label(messages.vertex, index)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <p className="text-sm text-muted-foreground">{messages.editHint}</p>
            <Coordinates
              key={`${selection.feature}-${selection.part}-${selection.vertex}`}
              point={point}
              messages={messages}
              onMove={(coordinates) => onMove(selection.vertex, coordinates)}
            />
            {(canInsert || part.points.length > part.minimum) && (
              <div className="flex flex-wrap gap-2">
                {canInsert && (
                  <Button variant="outline" size="sm" onClick={onInsert}>
                    <Plus aria-hidden="true" />
                    {messages.insert}
                  </Button>
                )}
                {part.points.length > part.minimum && (
                  <Button variant="outline" size="sm" onClick={onRemove}>
                    {messages.remove}
                  </Button>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.noVertices}</p>
        )}
        <Button
          onClick={onDelete}
          variant="ghost"
          className="justify-self-start text-destructive"
        >
          <Trash2 aria-hidden="true" />
          {messages.deleteFeature}
        </Button>
      </CardContent>
    </Card>
  )
}
