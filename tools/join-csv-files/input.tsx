import { useRef, useState } from "react"
import { readCsv } from "@workspace/record-csv/table"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Table2 } from "@workspace/ui/icons"
import { makeTable, uniqueNames, type Table } from "./core/join"
import type { Messages } from "./types"

type Source = { name: string; table: Table }
export const selectClass =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"

export function useInput(onChange: () => void) {
  const revision = useRef(0)
  const [source, setSource] = useState<Source>()
  const [key, setKey] = useState<number>()
  const [status, setStatus] = useState<"reading" | "invalid">()

  function replace(next: Source) {
    revision.current++
    setSource(next)
    setKey(undefined)
    setStatus(undefined)
    onChange()
  }

  async function open(file: File) {
    const request = ++revision.current
    setStatus("reading")
    onChange()
    try {
      const bytes = await file.arrayBuffer()
      if (request !== revision.current) return
      const table = makeTable(readCsv(new Uint8Array(bytes), file.name).rows)
      replace({ name: file.name, table })
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  function choose(index: number) {
    setKey(index)
    onChange()
  }

  return { source, key, status, choose, open, replace }
}

export function CsvInput({
  state,
  side,
  keyColumn,
  messages: m,
}: {
  state: ReturnType<typeof useInput>
  side: "first" | "second"
  keyColumn: number
  messages: Messages
}) {
  return (
    <fieldset className="grid min-w-0 content-start gap-3">
      <legend className="mb-2 text-sm font-semibold">{m[side]}</legend>
      <FileDropPicker
        name={state.source?.name ?? ""}
        accept=".csv"
        formats=".csv"
        icon={Table2}
        labels={m}
        onFile={(file) => void state.open(file)}
      />
      {state.status && (
        <p
          role="status"
          className={
            state.status === "invalid"
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {m[state.status]}
        </p>
      )}
      {state.source && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.keyColumn}
          <select
            className={selectClass}
            value={keyColumn}
            onChange={(event) =>
              state.choose(Number(event.currentTarget.value))
            }
          >
            <option value={-1}>{m.chooseColumn}</option>
            {uniqueNames(state.source.table.headers).map((header, index) => (
              <option key={header} value={index} dir="auto">
                {header}
              </option>
            ))}
          </select>
        </label>
      )}
    </fieldset>
  )
}
