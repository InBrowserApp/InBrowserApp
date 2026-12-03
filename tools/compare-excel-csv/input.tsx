import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Table2 } from "@workspace/ui/icons"
import { columnNames, type Sheet } from "./core/table"
import type { Side } from "./core/compare"
import type { Messages } from "./types"

export type Source = { name: string; sheets: Sheet[] }
type Selection = { sheet: number; key?: number }
const initialSelection = { sheet: 0 }
export const selectClass =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"

function defaultSheet(source: Source) {
  return Math.max(
    0,
    source.sheets.findIndex((sheet) => sheet.columns.length)
  )
}

export function useSource(onChange: () => void) {
  const revision = useRef(0)
  const [source, setSource] = useState<Source>()
  const [selection, setSelection] = useState<Selection>(initialSelection)
  const [status, setStatus] = useState<"reading" | "invalid">()

  function selectSheet(sheet: number) {
    setSelection({ sheet })
    onChange()
  }

  function replace(next: Source) {
    revision.current++
    setSource(next)
    setStatus(undefined)
    selectSheet(defaultSheet(next))
  }

  async function open(file: File) {
    const request = ++revision.current
    setStatus("reading")
    onChange()
    try {
      const { readSheets } = await import("./read")
      const sheets = await readSheets(file)
      if (request === revision.current) replace({ name: file.name, sheets })
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  function selectKey(key: number) {
    setSelection((previous) => ({ ...previous, key }))
    onChange()
  }

  return {
    source,
    selection,
    status,
    open,
    replace,
    selectSheet,
    selectKey,
    sheet: source?.sheets[selection.sheet],
  }
}

export function CompareInput({
  state,
  side,
  keyColumn,
  messages: m,
}: {
  state: ReturnType<typeof useSource>
  side: Side
  keyColumn: number
  messages: Messages
}) {
  const { source, sheet, selection, status, open, selectSheet, selectKey } =
    state
  const names = columnNames(sheet?.columns ?? [])
  return (
    <fieldset className="grid min-w-0 content-start gap-3">
      <legend className="mb-2 text-sm font-semibold">{m[side]}</legend>
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".csv,.xlsx,.xls"
        formats=".csv, .xlsx, .xls"
        icon={Table2}
        labels={m}
        onFile={(file) => void open(file)}
      />
      {status && (
        <p
          role="status"
          className={
            status === "invalid"
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {m[status]}
        </p>
      )}
      {source && source.sheets.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.worksheet}
          <select
            className={selectClass}
            value={selection.sheet}
            onChange={(event) => selectSheet(Number(event.currentTarget.value))}
          >
            {source.sheets.map(({ name }, index) => (
              <option key={name} value={index} dir="auto">
                {name}
              </option>
            ))}
          </select>
        </label>
      )}
      {sheet &&
        (sheet.columns.length ? (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.keyColumn}
            <select
              className={selectClass}
              value={keyColumn}
              onChange={(event) => selectKey(Number(event.currentTarget.value))}
            >
              <option value={-1}>{m.chooseColumn}</option>
              {sheet.columns.map(({ id }, index) => (
                <option key={id} value={index} dir="auto">
                  {names[index]}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p className="text-sm text-muted-foreground">{m.emptySheet}</p>
        ))}
    </fieldset>
  )
}
