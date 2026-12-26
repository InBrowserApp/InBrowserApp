import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse, limit, bookmarksHtml } from "./core/bookmarks"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center justify-between gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:max-w-full [&_button]:whitespace-normal"
const placeholder = "https://example.org/\nhttps://example.com/docs"

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function BookmarksHtmlGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"reading" | "failed" | "large">()
  const task = useTextFileImport(decode)
  const parsed = useMemo(
    () => (status ? null : parse(source)),
    [source, status]
  )
  const problem = status ?? parsed?.error
  const clear = !!(source || status)
  const items = parsed?.items ?? []
  const skipped = parsed?.skipped ?? []
  const sample = [
    "URL\tTitle\tFolder",
    "https://example.org/\tExample\t" + m.sampleFolder,
    "https://developer.mozilla.org/\tMDN\t" +
      m.sampleFolder +
      "/" +
      m.sampleSubfolder,
    "https://www.w3.org/\tW3C\t" + m.sampleFolder,
  ].join("\n")
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
  }
  function open(file: File) {
    if (file.size > limit) {
      task.cancel()
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(file, edit, () => setStatus("failed"))
  }
  function download() {
    downloadBlob(
      new Blob([bookmarksHtml(items)], { type: "text/html;charset=utf-8" }),
      "bookmarks.html"
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className="flex flex-wrap gap-2">
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".txt,.csv,.tsv,text/plain,text/csv,text/tab-separated-values"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                edit(clear ? "" : sample)
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          id={id}
          className="field-sizing-fixed h-56 font-mono text-base [tab-size:3] md:text-sm"
          placeholder={placeholder}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          dir="ltr"
          value={source.replace(/\r\n?/g, "\n")}
          onChange={(e) => edit(e.target.value)}
          aria-describedby={id + "hint"}
        />
        {problem && (
          <p
            className={
              problem === "reading" ? "text-sm" : "text-sm text-destructive"
            }
            role="status"
          >
            {m[problem]}
          </p>
        )}
        {source && status && status !== "reading" && (
          <Button
            variant="outline"
            size="sm"
            className="h-auto min-h-10 justify-self-start whitespace-normal"
            onClick={() => {
              edit(source)
              document.getElementById(id)?.focus()
            }}
          >
            {m.back}
          </Button>
        )}
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </section>
      <section className={panel}>
        <div className={actions}>
          <h2 className="font-medium">{m.preview}</h2>
          <Button size="sm" disabled={!items.length} onClick={download}>
            <Download />
            {m.download}
          </Button>
        </div>
        {parsed?.items ? (
          <div className="grid gap-3 text-sm" role="status">
            <dl className="flex flex-wrap gap-x-6 gap-y-2">
              {(
                [
                  [m.accepted, items.length],
                  [m.skipped, skipped.length],
                ] as const
              ).map(([label, count]) => (
                <div key={label} className="flex items-baseline gap-2">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-medium">
                    {count.toLocaleString(lang)}
                  </dd>
                </div>
              ))}
            </dl>
            {skipped.length > 0 && (
              <p className="text-destructive">
                {m.invalid}{" "}
                <bdi dir="ltr" className="mt-1 block font-mono font-semibold">
                  {skipped.slice(0, 12).join(", ")}
                  {skipped.length > 12 ? "…" : ""}
                </bdi>
              </p>
            )}
          </div>
        ) : (
          !problem && (
            <p className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
              {m.empty}
            </p>
          )
        )}
        {items.length > 0 && (
          <ul className="max-h-96 divide-y overflow-y-auto text-sm">
            {items.slice(0, 50).map(({ path, title, url }, i) => (
              <li key={i} className="grid gap-1 py-3 first:pt-0">
                {path.length > 0 && (
                  <bdi dir="auto" className="text-xs text-muted-foreground">
                    {path.join(" / ")}
                  </bdi>
                )}
                {title !== url && (
                  <bdi dir="auto" className="font-medium">
                    {title}
                  </bdi>
                )}
                <bdi dir="ltr">{url}</bdi>
              </li>
            ))}
          </ul>
        )}
        {items.length > 50 && (
          <p className="text-sm text-muted-foreground">{m.more}</p>
        )}
      </section>
    </div>
  )
}
