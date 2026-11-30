import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Box } from "@workspace/ui/icons"
import { millimetersPerUnit } from "./core/scale"

import type { SourceUnit } from "./core/scale"
import type { ComparisonModel } from "./load-comparison"
import type Messages from "./messages/en.json"

const acceptModels = ".stl,.obj,.glb,.3mf"
const units = Object.keys(millimetersPerUnit) as SourceUnit[]

type Entry =
  | { kind: "loading" | "invalid"; name?: string }
  | { kind: "ready"; name: string; model: ComparisonModel; unit: SourceUnit }

export function useSide() {
  const [entry, setEntry] = useState<Entry>()
  const active = useRef<AbortController>(null)
  const model = entry?.kind === "ready" ? entry.model : undefined
  const unit = entry?.kind === "ready" ? entry.unit : "millimeter"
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

  return { entry, model, unit, open, setUnit }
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
        <div className="grid gap-1.5">
          <label className="text-sm font-medium" htmlFor={`${id}-unit`}>
            {m.sourceUnits}
          </label>
          <select
            id={`${id}-unit`}
            value={side.unit}
            className="min-h-10 w-full rounded-lg border border-input bg-background px-2 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:max-w-xs"
            onChange={(event) =>
              side.setUnit(event.currentTarget.value as SourceUnit)
            }
          >
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {m[unit]}
              </option>
            ))}
          </select>
        </div>
      )}
      <div role="status" className="text-sm text-muted-foreground empty:hidden">
        {entry?.kind === "loading"
          ? m.loading
          : entry?.kind === "invalid"
            ? m.invalid
            : null}
      </div>
    </section>
  )
}
