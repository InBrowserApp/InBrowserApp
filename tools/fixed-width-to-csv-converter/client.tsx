import { tooLarge } from "./core/limits"
import { useEffect, useEffectEvent, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText, Sparkles } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/convert"
import type Messages from "./messages/en.json"

const initial: Request = { source: "", widths: "4,12,*", trim: true }
const example = "0007Lee, Sam    West\n0012Ana Cruz    North"
const previewLimit = 16000
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex min-h-10 flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"
const area =
  "field-sizing-fixed h-44 min-w-0 resize-y font-mono leading-relaxed [tab-size:4] sm:h-52"

export default function FixedWidthToCsvConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof Messages
}) {
  const id = useId()
  const field = useRef<HTMLTextAreaElement>(null)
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
  const process = useEffectEvent(() => {
    if (!state) run(request, setState, () => setState({ kind: "error" }))
  })
  useEffect(() => {
    if (!request.source) return
    const timer = window.setTimeout(process, 150)
    return () => window.clearTimeout(timer)
  }, [request])
  function update(change: Partial<Request>) {
    cancel()
    setState(undefined)
    setRequest({ ...request, ...change })
  }
  const result = state?.kind === "success" ? state : null
  const clipped = result && result.text.length > previewLimit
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
            onClick={() => {
              update(source ? { source: "" } : { ...initial, source: example })
              queueMicrotask(() => {
                field.current?.focus()
                if (!source) field.current?.select()
              })
            }}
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
            onPaste={(e) => {
              const { selectionStart, selectionEnd } = e.currentTarget
              const pasted = e.clipboardData.getData("text/plain")
              if (
                tooLarge(
                  source.slice(0, selectionStart) +
                    pasted +
                    source.slice(selectionEnd)
                )
              ) {
                e.preventDefault()
                cancel()
                setState({ kind: "limit" })
              }
            }}
            spellCheck={false}
            placeholder={example}
            ref={field}
            wrap="off"
            autoCapitalize="none"
            autoCorrect="off"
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
            accept=".txt,.dat,.fwf,.prn,text/plain"
            label={m.open}
            onFile={(file) => update({ source: file })}
          />
        </div>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.widths}
          <Input
            dir="ltr"
            className="h-11 font-mono md:text-base"
            value={request.widths}
            onChange={(e) => update({ widths: e.target.value })}
            aria-invalid={state?.kind === "layout"}
            aria-describedby={id + "hint"}
          />
        </label>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <label className="flex min-h-10 items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={request.trim}
            onChange={(e) => update({ trim: e.target.checked })}
          />
          {m.trim}
        </label>
        {state && state.kind !== "success" && (
          <p role="alert" className="text-sm text-destructive">
            {"line" in state
              ? m[state.kind].replace("{line}", state.line.toLocaleString(lang))
              : m[state.kind]}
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
          wrap="off"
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
                  type: "text/csv;charset=utf-8",
                }),
                fitDownloadName(name + "-converted.csv")
              )
            }}
          >
            <Download />
            {m.download}
          </Button>
        </div>
        {result?.warning && (
          <p role="status" className="text-sm">
            {m.warning}
          </p>
        )}
        {clipped && (
          <p className="text-sm text-muted-foreground">{m.preview}</p>
        )}
        {!!result?.short && (
          <p role="status" className="text-sm">
            {m.short.replace("{count}", result.short.toLocaleString(lang))}
          </p>
        )}
      </section>
    </fieldset>
  )
}
