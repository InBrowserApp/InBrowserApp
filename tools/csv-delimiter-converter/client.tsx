import { useEffect, useEffectEvent, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText, Sparkles } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/convert"
import type Messages from "./messages/en.json"

const separators = { comma: ",", tab: "\t", semicolon: ";", pipe: "|" }
const initial: Request = { source: "", from: "", to: "" }
const example = 'ID;Name;Price\n001;"Lee, Sam";12,50\n002;Rivera;8,75'
const previewLimit = 16000
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex min-h-10 flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
const area =
  "field-sizing-fixed h-44 min-w-0 resize-y font-mono leading-relaxed [tab-size:4] sm:h-52"

export default function CsvDelimiterConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [request, setRequest] = useState(initial)
  const [state, setState] = useState<Result>()
  const { source } = request
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const process = useEffectEvent(() =>
    run(request, setState, () => setState({ kind: "error" }))
  )
  useEffect(() => {
    if (!request.source) return
    const timer = window.setTimeout(
      process,
      typeof request.source === "string" ? 150 : 0
    )
    return () => {
      window.clearTimeout(timer)
      cancel()
    }
  }, [request, cancel])
  function update(change: Partial<Request>) {
    cancel()
    setState(undefined)
    setRequest({ ...request, ...change })
  }
  const result = state?.kind === "success" ? state : null
  const tsv = result?.output === "\t"
  const format = tsv ? "TSV" : "CSV"
  const clipped = result && result.text.length > previewLimit
  function select(key: "from" | "to") {
    const delimiter = key === "from" ? result?.input : result?.output
    const detected = Object.entries(separators).find(
      ([, value]) => value === delimiter
    )
    return (
      <label className="grid min-w-0 gap-2 text-sm font-medium">
        {m[key]}
        <select
          className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          value={request[key]}
          onChange={(e) => update({ [key]: e.currentTarget.value })}
        >
          <option value="">
            {m.auto}
            {!request[key] && detected
              ? " · " + m[detected[0] as keyof typeof separators]
              : ""}
          </option>
          {Object.entries(separators).map(([name, value]) => (
            <option value={value} key={name}>
              {m[name as keyof typeof separators]}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <section
        className={panel}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("Files")) e.preventDefault()
        }}
        onDrop={(e) => {
          const file = e.dataTransfer.files[0]
          if (file) {
            e.preventDefault()
            update({ source: file })
          }
        }}
      >
        <div className={actions + " justify-between"}>
          <h2 className="font-medium" id={id + "source"}>
            {m.source}
          </h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              update(source ? initial : { source: example, from: "" })
            }
          >
            {source ? <Eraser /> : <Sparkles />}
            {source ? m.clear : m.example}
          </Button>
        </div>
        {typeof source === "string" ? (
          <Textarea
            aria-labelledby={id + "source"}
            className={area}
            dir="ltr"
            value={source}
            spellCheck={false}
            placeholder={m.placeholder}
            onChange={(e) => update({ source: e.currentTarget.value })}
          />
        ) : (
          <div className="flex min-w-0 items-center gap-2 rounded-lg border p-3">
            <FileText className="size-5 shrink-0" />
            <bdi>{source.name}</bdi>
          </div>
        )}
        <div className={actions}>
          <ToolOpenTextFile
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
            label={m.open}
            onFile={(file) => update({ source: file })}
          />
        </div>
        {select("from")}
        {state && state.kind !== "success" && (
          <p role="alert" className="text-sm text-destructive">
            {m[state.kind]}
          </p>
        )}
      </section>
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <h2 id={id + "result"} className="font-medium">
            {m.result}
          </h2>
          <span role="status" className="text-sm text-muted-foreground">
            {result ? (
              <>
                {m.rows} <bdi>{result.rows.toLocaleString(lang)}</bdi> ·{" "}
                {m.columns} <bdi>{result.columns.toLocaleString(lang)}</bdi>
              </>
            ) : source && !state ? (
              m.busy
            ) : (
              ""
            )}
          </span>
        </div>
        <Textarea
          aria-labelledby={id + "result"}
          className={area}
          dir="ltr"
          readOnly
          spellCheck={false}
          value={
            result?.text
              .slice(0, previewLimit)
              .replace(/[\ud800-\udbff]$/, "") ?? ""
          }
          placeholder={source ? "" : m.empty}
        />
        <div className={actions}>
          <ToolCopyButton
            value={result?.text ?? ""}
            key={result ? "ready" : "idle"}
            variant="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            size="sm"
            variant="outline"
            disabled={!result}
            onClick={() => {
              const name =
                typeof source === "string"
                  ? "table"
                  : source.name.replace(/\.[^.]+$/, "")
              downloadBlob(
                new Blob([result!.text], {
                  type: tsv
                    ? "text/tab-separated-values;charset=utf-8"
                    : "text/csv;charset=utf-8",
                }),
                name + "-converted." + format.toLowerCase()
              )
            }}
          >
            <Download />
            {m.download.replace("{format}", format)}
          </Button>
        </div>
        {select("to")}
        <div className="grid gap-1 text-sm text-muted-foreground">
          {clipped && <p>{m.preview}</p>}
          {result?.columns === 1 && <p>{m.single}</p>}
          {!request.to && <p>{m.hint}</p>}
        </div>
      </section>
    </fieldset>
  )
}
