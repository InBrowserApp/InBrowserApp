import { useId } from "react"
import { units } from "@workspace/ui/lib/planar-measurement"
import type English from "./messages/en.json"

export type Selection = {
  models: File[]
  index: number
  assets: File[]
  unit: number
  up: "y" | "z"
}

export const filePath = (file: File) => file.webkitRelativePath || file.name
const selectClass =
  "h-11 min-w-0 max-w-full rounded-lg border bg-background px-3 text-sm"

export function modelDefaults(file: File) {
  return /\.stl$/i.test(file.name)
    ? ({ unit: 0, up: "z" } as const)
    : ({ unit: 2, up: "y" } as const)
}

export function ConversionOptions({
  selection,
  messages: m,
  onChange: setSelection,
}: {
  selection: Selection
  messages: typeof English
  onChange: (selection: Selection) => void
}) {
  const modelId = useId()
  const unitsId = useId()
  const upId = useId()

  return (
    <div className="flex flex-wrap gap-3 rounded-xl border p-3">
      {selection.models.length > 1 && (
        <div className="grid min-w-0 gap-1">
          <label htmlFor={modelId} className="text-sm font-medium">
            {m.model}
          </label>
          <select
            id={modelId}
            className={selectClass}
            value={selection.index}
            onChange={(event) => {
              const index = Number(event.currentTarget.value)
              setSelection({
                ...selection,
                index,
                ...modelDefaults(selection.models[index]!),
              })
            }}
          >
            {selection.models.map((file, index) => (
              <option key={index} value={index}>
                {filePath(file)}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="grid min-w-0 gap-1">
        <label htmlFor={unitsId} className="text-sm font-medium">
          {m.sourceUnits}
        </label>
        <select
          id={unitsId}
          className={selectClass}
          value={selection.unit}
          onChange={(event) =>
            setSelection({
              ...selection,
              unit: Number(event.currentTarget.value),
            })
          }
        >
          {units.map(({ symbol, label }, index) => (
            <option key={symbol} value={index}>
              {m[label]}
            </option>
          ))}
        </select>
      </div>
      <div className="grid min-w-0 gap-1">
        <label htmlFor={upId} className="text-sm font-medium">
          {m.upAxis}
        </label>
        <select
          id={upId}
          className={selectClass}
          value={selection.up}
          onChange={(event) =>
            setSelection({
              ...selection,
              up: event.currentTarget.value as Selection["up"],
            })
          }
        >
          <option value="y">{m.yUp}</option>
          <option value="z">{m.zUp}</option>
        </select>
      </div>
    </div>
  )
}
