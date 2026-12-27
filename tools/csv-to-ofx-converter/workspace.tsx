import { useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { FileText, Landmark, Lock, Upload } from "@workspace/ui/icons"
import type { Messages, Variant } from "./copy"
import { findHeader, sampleRows, tableFor } from "./core/data"
import type { ReadSource, Source } from "./core/data"
import { Field, Select } from "./fields"
import { MappingEditor } from "./mapping-editor"
import type { StatementAdapter } from "./preview"
import type { Settings } from "./mapping-editor"

type LoadedSource = Source & { request: number }

export default function Workspace({
  lang,
  messages: m,
  variant,
  read,
  adapter,
}: {
  lang: string
  messages: Messages
  variant: Variant
  read: ReadSource
  adapter?: StatementAdapter
}) {
  const input = useRef<HTMLInputElement>(null)
  const sequence = useRef(0)
  const [source, setSource] = useState<LoadedSource | null>(null)
  const [status, setStatus] = useState<"idle" | "reading" | "error">("idle")
  const [drag, setDrag] = useState(false)
  const excel = variant === "excel"
  const accept = excel ? ".xlsx,.xls" : ".csv,.tsv"
  const Icon = excel ? FileText : Landmark

  async function open(file: File) {
    const request = ++sequence.current
    setStatus("reading")
    try {
      const sheets = await read(file)
      if (request !== sequence.current) return
      if (!sheets.length) {
        setStatus("error")
        return
      }
      setSource({ name: file.name, sheets, request })
      setStatus("idle")
    } catch {
      if (request === sequence.current) setStatus("error")
    }
  }

  function trySample() {
    setSource({
      request: ++sequence.current,
      name: "sample-statement" + (excel ? ".xlsx" : ".csv"),
      sheets: [{ name: "Transactions", rows: sampleRows }],
    })
    setStatus("idle")
  }

  return (
    <div className="min-w-0 space-y-3">
      <Input
        ref={input}
        type="file"
        className="hidden"
        accept={accept}
        aria-label={m.chooseFile}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (file) void open(file)
        }}
      />
      <div
        className={
          "rounded-xl border transition-colors " +
          (drag ? "border-primary bg-muted" : "bg-card")
        }
        onDragOver={(event) => {
          event.preventDefault()
          setDrag(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setDrag(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDrag(false)
          const file = event.dataTransfer.files[0]
          if (file) void open(file)
        }}
      >
        {source ? (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <Icon
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <bdi className="min-w-0 text-sm font-medium break-all">
                {source.name}
              </bdi>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => input.current?.click()}
            >
              {m.replaceFile}
            </Button>
          </div>
        ) : (
          <div className="m-2 flex flex-col items-center rounded-lg border border-dashed px-5 py-8 text-center sm:py-10">
            <span className="mb-4 grid size-12 place-items-center rounded-xl border bg-muted/50">
              <Upload
                aria-hidden="true"
                className="size-5 text-muted-foreground"
              />
            </span>
            <p className="font-heading text-lg font-semibold">
              {excel ? m.dropExcel : m.dropCsv}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              <bdi>{excel ? ".xlsx, .xls" : ".csv, .tsv"}</bdi>
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Button type="button" onClick={() => input.current?.click()}>
                {m.chooseFile}
              </Button>
              <Button type="button" variant="outline" onClick={trySample}>
                {m.sample}
              </Button>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock aria-hidden="true" className="size-3 shrink-0" />
              {m.privacy}
            </p>
          </div>
        )}
      </div>
      {status === "reading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.readError}
        </p>
      )}
      {source && (
        <div hidden={status === "reading"}>
          <StatementEditor
            key={source.request}
            source={source}
            adapter={adapter}
            excel={excel}
            lang={lang}
            m={m}
          />
        </div>
      )}
    </div>
  )
}

type EditorProps = {
  adapter?: StatementAdapter
  source: Source
  excel: boolean
  lang: string
  m: Messages
}

function firstSheet(sheets: Source["sheets"]) {
  const first = { sheetIndex: 0, header: findHeader(sheets[0]!.rows) }
  for (const [sheetIndex, { rows }] of sheets.entries()) {
    const header = sheetIndex === 0 ? first.header : findHeader(rows)
    if (
      rows[header]?.length &&
      rows.some(
        (row, index) =>
          index > header && row?.some((cell) => String(cell ?? "").trim())
      )
    ) {
      return { sheetIndex, header }
    }
  }
  return first
}

const defaultSettings: Settings = {
  type: "checking",
  currency: "USD",
  id: "",
  bank: "",
  balance: "",
}

function StatementEditor({ source, excel, lang, m, adapter }: EditorProps) {
  const [{ sheetIndex, header }, setSelection] = useState(() =>
    firstSheet(source.sheets)
  )
  const [settings, setSettings] = useState(defaultSettings)
  const { rows, date1904 } = source.sheets[sheetIndex]!
  const table = useMemo(() => {
    const next = tableFor(rows, header)
    return next.headers.length &&
      next.entries.some((row) => row.some((cell) => String(cell ?? "").trim()))
      ? next
      : null
  }, [rows, header])
  const error = useMemo(
    () => table && adapter?.validate(table),
    [table, adapter]
  )
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="grid gap-3 border-b p-4 sm:grid-cols-2 sm:p-5">
        {excel && (
          <Field label={m.sheet}>
            <Select
              value={sheetIndex}
              onChange={(event) => {
                const next = Number(event.target.value)
                setSettings(defaultSettings)
                setSelection({
                  sheetIndex: next,
                  header: findHeader(source.sheets[next]!.rows),
                })
              }}
            >
              {source.sheets.map(({ name }, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </Select>
          </Field>
        )}
        <Field label={m.headerRow}>
          <Input
            key={sheetIndex}
            className="w-full sm:max-w-36"
            type="number"
            min={1}
            max={rows.length || 1}
            defaultValue={header + 1}
            onChange={({ currentTarget }) => {
              if (currentTarget.validity.valid && currentTarget.value) {
                setSelection({
                  sheetIndex,
                  header: currentTarget.valueAsNumber - 1,
                })
              }
            }}
            onBlur={({ currentTarget }) => {
              currentTarget.value = String(header + 1)
            }}
          />
        </Field>
      </div>
      {error ? (
        <p role="alert" className="p-5 text-sm text-destructive">
          {error}
        </p>
      ) : table ? (
        <MappingEditor
          key={sheetIndex + ":" + header}
          name={source.name}
          adapter={adapter}
          lang={lang}
          m={m}
          date1904={date1904}
          header={header}
          table={table}
          settings={settings}
          setSettings={setSettings}
        />
      ) : (
        <p role="status" className="p-5 text-sm text-muted-foreground">
          {m.emptySheet}
        </p>
      )}
    </div>
  )
}
