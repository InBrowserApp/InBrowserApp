import { useEffect, useId, useRef, useState } from "react"
import { readCsv, serializeCsv } from "@workspace/record-csv/table"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Folder, Layers } from "@workspace/ui/icons"
import { example } from "./example"
import { BoreholeFigure } from "./figure"
import { readLog } from "./log"
import type { Messages } from "./messages"

type Draft = { hole: string; unit: "m" | "ft"; layers: string; samples: string }
type Table = "layers" | "samples"
const initial: Draft = { hole: "", unit: "m", layers: "", samples: "" }

function TableInput({
  name,
  value,
  onChange,
  error,
  messages: m,
}: {
  name: Table
  value: string
  onChange: (value: string) => void
  error?: string
  messages: Messages
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const [readError, setReadError] = useState(false)
  const request = useRef(0)
  useEffect(
    () => () => {
      request.current++
    },
    []
  )
  const placeholder =
    name === "layers" ? "top,bottom,description" : "depth,label"

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-medium" htmlFor={id}>
          {m[name]}
        </label>
        <Button
          size="sm"
          variant="outline"
          onClick={() => picker.current?.click()}
          type="button"
        >
          <Folder aria-hidden="true" />
          {m.importCsv}
        </Button>
        <input
          type="file"
          ref={picker}
          accept=".csv,.tsv,text/csv,text/tab-separated-values"
          hidden
          onChange={async (event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (!file) return
            const id = ++request.current
            setReadError(false)
            try {
              const bytes = new Uint8Array(await file.arrayBuffer())
              const { rows, format } = readCsv(bytes, file.name)
              if (id === request.current) {
                onChange(
                  serializeCsv(rows, undefined, {
                    ...format,
                    delimiter: ",",
                    directive: "",
                  })
                )
              }
            } catch {
              if (id === request.current) setReadError(true)
            }
          }}
        />
      </div>
      <p id={`${id}-help`} className="text-xs text-muted-foreground">
        {name === "layers" ? m.layerFormat : m.sampleFormat}
      </p>
      <Textarea
        id={id}
        dir="ltr"
        className="min-h-24 font-mono text-sm"
        spellCheck={false}
        placeholder={placeholder}
        value={value}
        aria-describedby={`${id}-help${error || readError ? ` ${id}-error` : ""}`}
        aria-invalid={Boolean(error || readError)}
        onChange={(event) => {
          request.current++
          setReadError(false)
          onChange(event.target.value)
        }}
      />
      {(readError || error) && (
        <Alert variant="destructive" role="alert" id={`${id}-error`}>
          <AlertDescription>{readError ? m.readError : error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [draft, setDraft] = useState<Draft>(initial)
  const [result, setResult] = useState<ReturnType<typeof readLog>>()
  const [revision, setRevision] = useState(0)
  const format = new Intl.NumberFormat(lang, { useGrouping: false })

  function update(next: Partial<Draft>) {
    setDraft((previous) => ({ ...previous, ...next }))
    setResult(undefined)
  }

  function loadExample() {
    const next = { ...example, unit: "m" as const }
    setDraft(next)
    setResult(readLog(next.layers, next.samples))
    setRevision((revision) => revision + 1)
  }

  const problem = result?.problem
  const error =
    problem && m[problem.key].replace("{row}", format.format(problem.row ?? 0))
  return (
    <div
      data-tool="borehole-log-generator"
      className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <form
        className="space-y-4 rounded-xl border p-4"
        onSubmit={(event) => {
          event.preventDefault()
          setResult(readLog(draft.layers, draft.samples))
        }}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <label className="space-y-1 text-sm font-medium">
            <span>{m.hole}</span>
            <Input
              dir="auto"
              maxLength={96}
              placeholder="BH-01"
              value={draft.hole}
              onChange={(event) => update({ hole: event.target.value })}
            />
          </label>
          <label className="space-y-1 text-sm font-medium">
            <span>{m.unit}</span>
            <select
              className="block h-8 w-full rounded-lg border bg-background px-2 text-sm"
              value={draft.unit}
              onChange={(event) =>
                update({ unit: event.target.value === "ft" ? "ft" : "m" })
              }
            >
              <option value="m">m</option>
              <option value="ft">ft</option>
            </select>
          </label>
        </div>
        {(["layers", "samples"] as const).map((name) => (
          <TableInput
            key={`${name}-${revision}`}
            name={name}
            value={draft[name]}
            onChange={(value) => update({ [name]: value })}
            error={problem?.table === name ? error : undefined}
            messages={m}
          />
        ))}
        <div className="flex flex-wrap gap-2">
          <Button type="submit">
            <Layers aria-hidden="true" />
            {m.plot}
          </Button>
          <Button type="button" variant="outline" onClick={loadExample}>
            {m.example}
          </Button>
        </div>
      </form>
      {result?.log ? (
        <BoreholeFigure
          log={result.log}
          hole={draft.hole}
          unit={draft.unit}
          lang={lang}
          messages={m}
        />
      ) : (
        <div className="grid min-h-40 place-items-center rounded-xl border border-dashed px-6 text-center text-sm text-muted-foreground">
          {m.empty}
        </div>
      )}
    </div>
  )
}
