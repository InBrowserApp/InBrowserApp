import { useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { EyeOff, Lock } from "@workspace/ui/icons"
import { annotationLines } from "./annotations"
import type { Geometry, Kind, Shape } from "./core/model"
import type { Messages } from "./toolbar"
import { hasEditablePosition } from "./use-interaction"

const specialLabels = {
  graph: "objectGraph",
  onCurve: "objectOnPath",
  calculation: "objectCalculation",
  annotation: "objectCaption",
  rotate: "objectRotate",
  translate: "objectTranslate",
  dilate: "objectDilate",
  lengthRatio: "objectLengthRatio",
} satisfies Partial<Record<Kind, keyof Messages>>

function kindName(kind: Kind, messages: Messages) {
  if (kind in specialLabels)
    return messages[specialLabels[kind as keyof typeof specialLabels]]
  return messages[kind as Exclude<Kind, keyof typeof specialLabels>]
}

export function ObjectInspector({
  id,
  shapes,
  selected,
  geometry,
  messages,
  language,
  onSelect,
  onUpdate,
}: {
  id: string
  shapes: Shape[]
  selected?: Shape
  geometry: Map<number, Geometry>
  messages: Messages
  language: string
  onSelect: (id: number) => void
  onUpdate: (
    id: number,
    fields: Pick<Shape, "label" | "hidden" | "locked">
  ) => void
}) {
  const [query, setQuery] = useState("")
  const normal = (text: string) =>
    text.normalize("NFKC").toLocaleLowerCase(language)
  const key = normal(query.trim())
  const options = useMemo(() => {
    const numbers = new Intl.NumberFormat(language, { useGrouping: false })
    return shapes.map((shape) => {
      const kind = kindName(shape.kind, messages)
      const number = numbers.format(shape.id)
      const name =
        shape.label ||
        (shape.expression ? `y = ${shape.expression}` : `${kind} ${number}`)
      return { shape, kind, name, number }
    })
  }, [shapes, messages, language])
  const matching = options.filter(({ name, kind, number }) =>
    normal(`${name} ${kind} ${number}`).includes(key)
  )
  const byId = new Map(options.map((option) => [option.shape.id, option]))
  const value = selected && geometry.get(selected.id)

  return (
    <aside
      id={id}
      aria-label={messages.objects}
      className="order-first flex min-h-0 min-w-0 flex-col gap-2 border-b bg-card p-2 lg:order-none lg:border-s lg:border-b-0"
    >
      <input
        type="search"
        aria-label={messages.objectSearch}
        placeholder={messages.objectSearch}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-w-0 rounded border bg-background px-2 py-1 text-sm"
      />
      {matching.length ? (
        <ul className="max-h-32 min-h-10 flex-1 overflow-auto lg:max-h-80">
          {matching.map(({ shape, kind, name }) => (
            <li key={shape.id}>
              <Button
                type="button"
                variant={selected?.id === shape.id ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={selected?.id === shape.id}
                onClick={() => onSelect(shape.id)}
                title={name}
                className="w-full justify-start gap-2"
              >
                {shape.hidden && <EyeOff />}
                {shape.locked && <Lock />}
                <span className="truncate">{name}</span>
                {(shape.label || shape.expression) && (
                  <span className="ms-auto truncate text-xs text-muted-foreground">
                    {kind}
                  </span>
                )}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          {messages.objectNoMatches}
        </p>
      )}
      {selected && (
        <div className="grid gap-2 border-t pt-2">
          {value?.type === "annotation" && (
            <p className="max-h-28 overflow-auto text-sm wrap-anywhere whitespace-pre-wrap">
              {annotationLines(value.parts, language).join("\n")}
            </p>
          )}
          <label className="grid gap-1 text-xs text-muted-foreground">
            {messages.objectName}
            <input
              key={`${selected.id}:${selected.label ?? ""}`}
              defaultValue={selected.label ?? ""}
              placeholder={byId.get(selected.id)?.name}
              className="min-w-0 rounded border bg-background px-2 py-1 text-sm text-foreground"
              onBlur={(event) => {
                const label = event.currentTarget.value.trim() || undefined
                if (label !== selected.label) onUpdate(selected.id, { label })
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </label>
          <div className="flex flex-wrap gap-1">
            <Button
              size="sm"
              variant="outline"
              aria-pressed={!!selected.hidden}
              onClick={() =>
                onUpdate(selected.id, { hidden: !selected.hidden })
              }
            >
              <EyeOff />
              {messages.objectHidden}
            </Button>
            {hasEditablePosition(selected) && (
              <Button
                size="sm"
                variant="outline"
                aria-pressed={!!selected.locked}
                onClick={() =>
                  onUpdate(selected.id, { locked: !selected.locked })
                }
              >
                <Lock />
                {messages.lockPosition}
              </Button>
            )}
          </div>
          {selected.refs.length > 0 && (
            <div className="grid gap-1">
              <p className="text-xs text-muted-foreground">
                {messages.objectDependencies}
              </p>
              <div className="flex max-h-24 flex-wrap gap-1 overflow-auto">
                {[...new Set(selected.refs)].map((ref) => (
                  <Button
                    key={ref}
                    variant="ghost"
                    size="sm"
                    onClick={() => onSelect(ref)}
                    className="max-w-full truncate"
                  >
                    {byId.get(ref)?.name}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
