import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Box } from "@workspace/ui/icons"

import type { SourceUnit } from "./core/scale"
import type { ComparisonModel } from "./load-comparison"
import type Messages from "./messages/en.json"

const acceptModels = ".stl,.obj,.glb,.3mf"
const units = {
  millimeter: "mm",
  centimeter: "cm",
  meter: "m",
  inch: "in",
} satisfies Record<SourceUnit, string>
const unitOptions = Object.entries(units) as [SourceUnit, string][]
const selectClass =
  "min-h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 py-1 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9"

type Entry =
  | { kind: "loading" | "invalid"; name?: string }
  | {
      kind: "ready"
      name: string
      model: ComparisonModel
      unit: SourceUnit
      zUp: boolean
    }

export function useSide() {
  const [entry, setEntry] = useState<Entry>()
  const active = useRef<AbortController>(null)
  const model = entry?.kind === "ready" ? entry.model : undefined
  const unit = entry?.kind === "ready" ? entry.unit : "millimeter"
  const zUp = entry?.kind === "ready" && entry.zUp
  useEffect(() => () => active.current?.abort(), [])
  useEffect(() => model?.dispose, [model])

  async function open(source: File | Promise<File>) {
    active.current?.abort()
    const request = new AbortController()
    active.current = request
    let name = source instanceof File ? source.name : undefined
    setEntry({ kind: "loading", name })
    try {
      const file = await source
      name = file.name
      request.signal.throwIfAborted()
      const { loadComparison } = await import("./load-comparison")
      const next = await loadComparison(file, request.signal)
      if (request.signal.aborted) {
        next.dispose()
        return
      }
      setEntry({
        kind: "ready",
        name,
        model: next,
        unit: next.unit ?? "millimeter",
        zUp: next.zUp,
      })
    } catch {
      if (!request.signal.aborted) setEntry({ kind: "invalid", name })
    } finally {
      if (active.current === request) active.current = null
    }
  }

  function setUnit(value: SourceUnit) {
    setEntry((previous) =>
      previous?.kind === "ready" ? { ...previous, unit: value } : previous
    )
  }

  function setZUp(value: boolean) {
    setEntry((previous) =>
      previous?.kind === "ready" ? { ...previous, zUp: value } : previous
    )
  }

  return { entry, model, unit, zUp, open, setUnit, setZUp }
}

export function SideInput({
  label,
  side,
  messages: m,
}: {
  label: string
  side: ReturnType<typeof useSide>
  messages: typeof Messages
}) {
  const id = useId()
  const { entry, model } = side
  return (
    <section
      aria-labelledby={`${id}-label`}
      className="grid min-w-0 gap-2 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <h2 id={`${id}-label`} className="text-sm font-medium wrap-anywhere">
        {label}
      </h2>
      <FileDropPicker
        name={entry?.name ?? ""}
        accept={acceptModels}
        formats="STL · OBJ · GLB · 3MF"
        icon={Box}
        labels={{ chooseFile: m.open, changeFile: m.change, dropHint: m.drop }}
        onFile={(file) => void side.open(file)}
      />
      {model && !model.unit && (
        <div className="grid grid-cols-2 items-end gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium wrap-anywhere">
            {m.sourceUnits}
            <select
              value={side.unit}
              title={m[side.unit]}
              className={selectClass}
              onChange={(event) =>
                side.setUnit(event.currentTarget.value as SourceUnit)
              }
            >
              {unitOptions.map(([unit, symbol]) => (
                <option key={unit} value={unit} aria-label={m[unit]}>
                  {symbol}
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5 text-sm font-medium wrap-anywhere">
            {m.upAxis}
            <select
              value={side.zUp ? "Z" : "Y"}
              className={selectClass}
              onChange={(event) =>
                side.setZUp(event.currentTarget.value === "Z")
              }
            >
              <option value="Y">Y</option>
              <option value="Z">Z</option>
            </select>
          </label>
        </div>
      )}
      <div
        role="status"
        className="text-sm text-muted-foreground empty:sr-only"
      >
        {entry?.kind === "loading"
          ? m.loading
          : entry?.kind === "invalid"
            ? m.invalid
            : null}
      </div>
    </section>
  )
}
