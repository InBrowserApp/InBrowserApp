import { useState } from "react"
import { pivot, operations, type Options } from "./core/pivot"
import { Results } from "./results"
import { panel, select } from "./style"
import type { Messages } from "./client"
export function Builder({
  paused,
  m,
  lang,
  names,
  records,
  sample,
}: {
  m: Messages
  lang: string
  names: string[]
  records: string[][]
  paused: boolean
  sample: boolean
}) {
  const [settings, set] = useState<Options>({
    row: 0,
    column: sample ? 1 : -1,
    operation: sample ? "sum" : "count",
    measure: names.length - 1,
    decimal: ".",
  })
  if (paused) return null
  const { row, column, operation, decimal } = settings
  const result = pivot(records, names, settings, m)
  function field(key: "row" | "column" | "measure") {
    return (
      <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
        {m[key]}
        <select
          className={select}
          value={settings[key]}
          onChange={(e) => {
            const value = Number(e.target.value)
            set({
              ...settings,
              column: key === "row" && value === column ? -1 : column,
              [key]: value,
            })
          }}
        >
          {key === "column" && <option value={-1}>{m.none}</option>}
          {names.map((name, i) => (
            <option key={i} value={i} disabled={key === "column" && row === i}>
              {name}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <>
      <div className={panel}>
        <h2 className="font-medium">{m.title}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("row")}
          {field("column")}
          <label className="grid min-w-0 content-end gap-1 text-sm font-medium">
            {m.operation}
            <select
              className={select}
              value={operation}
              onChange={(e) =>
                set({
                  ...settings,
                  operation: e.target.value as Options["operation"],
                })
              }
            >
              {operations.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
          {operation !== "count" && (
            <>
              {field("measure")}
              <label className="grid min-w-0 gap-1 text-sm font-medium">
                {m.decimal}
                <select
                  className={select}
                  value={decimal}
                  onChange={(e) =>
                    set({ ...settings, decimal: e.target.value })
                  }
                >
                  <option value=".">1.25</option>
                  <option value=",">1,25</option>
                </select>
              </label>
            </>
          )}
        </div>
        {result.error && (
          <p role="alert" className="text-sm text-destructive">
            {result.error === "wide"
              ? m.wide
              : m.number.replace("{n}", result.record.toLocaleString(lang))}
          </p>
        )}
      </div>
      {result.table && (
        <Results m={m} table={result.table} summary={result.summary} />
      )}
    </>
  )
}
