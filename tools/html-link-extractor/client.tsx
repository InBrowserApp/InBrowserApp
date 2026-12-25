import { useEffect, useEffectEvent, useId, useRef, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/links"
import type english from "./messages/en.json"

export type Messages = typeof english
const previewLimit = 50
const limit = 2 * 1024 * 1024
const sample = `<nav>
  <a href="../prices" rel="nofollow">Pricing</a>
  <a href="/help">Help &amp; support</a>
  <a href="mailto:info@example.org">Email</a>
</nav>`
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal"

export default function HtmlLinkExtractor({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [page, setPage] = useState("")
  const [result, setResult] = useState<Result>()
  const [fileState, setFileState] = useState<"busy" | "large" | "readError">()
  const task = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./extract.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  const badPage =
    !!page.trim() && (!/^https?:\/\//i.test(page.trim()) || !URL.canParse(page))
  const hasSource = !!source.trim()
  const convert = useEffectEvent(() =>
    run({ source, page }, setResult, () => setResult({ error: "error" }))
  )
  useEffect(() => {
    if (!hasSource || fileState || badPage) return
    const timer = window.setTimeout(convert, 150)
    return () => {
      window.clearTimeout(timer)
      cancel()
    }
  }, [source, page, hasSource, fileState, badPage, cancel])
  function edit(text: string) {
    task.cancel()
    setResult(undefined)
    setFileState(
      text.length > limit || new Blob([text]).size > limit ? "large" : undefined
    )
    setSource(text)
  }
  function open(file: File) {
    task.cancel()
    setResult(undefined)
    if (file.size > limit) {
      setFileState("large")
      return
    }
    setFileState("busy")
    void task.read(file, edit, () => setFileState("readError"))
  }
  const clear = !!(source || page || fileState)
  const links = result && "links" in result ? result.links : []
  function outputStatus() {
    if (fileState) return fileState
    if (badPage) return
    if (!hasSource) return "prompt"
    if (!result) return "busy"
    return "error" in result ? "error" : "none"
  }
  const status = outputStatus()
  const headers = [m.destination, m.label, "rel"]
  function save() {
    const csv = writeCsv(
      headers,
      links.map((l) => [l.destination, l.label, l.rel]),
      /^\s*[=+@-]/
    )
    downloadBlob(
      new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
      "links.csv"
    )
  }
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className={panel}>
        <div className={actions}>
          <label htmlFor={id} className="me-auto font-medium">
            {m.source}
          </label>
          <ToolOpenTextFile
            accept=".html,.htm,.txt,text/html,text/plain"
            label={m.open}
            onFile={open}
          />
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              edit(clear ? "" : sample)
              setPage(clear ? "" : "https://example.org/docs/start")
              area.current?.focus()
            }}
          >
            {clear ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={area}
          value={source}
          dir="ltr"
          spellCheck={false}
          autoComplete="off"
          className="field-sizing-fixed h-48 resize-y font-mono sm:h-64"
          onChange={(e) => edit(e.target.value)}
          placeholder={m.paste}
        />
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor={id + "url"}>
            {m.page}
          </label>
          <Input
            id={id + "url"}
            dir="ltr"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            value={page}
            placeholder="https://example.org/docs/start"
            aria-invalid={badPage}
            aria-describedby={id + "hint"}
            onChange={(e) => {
              setResult(undefined)
              setPage(e.target.value)
            }}
          />
          <p
            id={id + "hint"}
            className={
              badPage
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {badPage ? m.badPage : m.hint}
          </p>
        </div>
      </div>
      <div className={panel}>
        <div className={actions}>
          <h2 className="me-auto font-medium">
            {m.output} ({links.length})
          </h2>
          <ToolCopyButton
            value={() => links.map((l) => l.destination).join("\n")}
            disabled={!links.length}
            key={links.length}
            variant="default"
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            type="button"
            disabled={!links.length}
            variant="outline"
            onClick={save}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </Button>
        </div>
        {links.length ? (
          <>
            <div className="max-h-96 overflow-auto rounded-lg border">
              <table className="w-full table-fixed text-start text-sm wrap-anywhere [&_td]:p-2 [&_td]:align-top [&_th]:p-2 [&_th]:text-start">
                <thead className="sticky top-0 bg-muted">
                  <tr>
                    {headers.map((h, i) => (
                      <th
                        scope="col"
                        className={i === 0 ? "w-1/2" : ""}
                        key={h}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {links
                    .slice(0, previewLimit)
                    .map(({ destination, label, rel }, i) => (
                      <tr className="border-t" key={i}>
                        <td dir="ltr">{destination}</td>
                        <td dir="auto">{label}</td>
                        <td dir="ltr">{rel}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            {links.length > previewLimit && (
              <p className="text-sm text-muted-foreground">{m.limited}</p>
            )}
          </>
        ) : status ? (
          <p
            role="status"
            className={
              ["error", "readError", "large"].includes(status)
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {m[status]}
          </p>
        ) : null}
      </div>
    </div>
  )
}
