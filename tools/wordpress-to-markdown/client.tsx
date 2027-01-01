import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Batch, Failure } from "./core/open"
import type Messages from "./messages/en.json"

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
function Preview({
  note,
  m,
}: {
  note: Batch["notes"][number]
  m: typeof Messages
}) {
  const { name, text } = note
  const limit = 32000
  return (
    <>
      <div className={bar}>
        <span className="font-medium">{m.preview}</span>
        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            className={action}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
          <Button
            className={action}
            onClick={() =>
              downloadBlob(
                new Blob([text], { type: "text/markdown;charset=utf-8" }),
                name
              )
            }
          >
            <Download data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </div>
      <Textarea
        aria-label={m.preview}
        dir="auto"
        readOnly
        spellCheck={false}
        value={text.slice(0, limit)}
        className="field-sizing-fixed h-80 min-w-0 font-mono text-sm"
      />
      {text.length > limit && (
        <p className="text-muted-foreground">{m.partial}</p>
      )}
    </>
  )
}
export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [batch, setBatch] = useState<Batch>()
  const [error, setError] = useState<Failure | "failed">()
  const [busy, setBusy] = useState<"reading" | "packing">()
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const task = useRef<AbortController | null>(null)
  const picker = useRef<HTMLButtonElement>(null)
  useEffect(() => () => task.current?.abort(), [])
  async function open(files: File[]) {
    task.current?.abort()
    setBatch(undefined)
    setQuery("")
    setIndex(0)
    setError(undefined)
    const file = files[0]
    setName(file?.name ?? "")
    if (!file) {
      setBusy(undefined)
      picker.current?.focus()
      return
    }
    const controller = new AbortController()
    task.current = controller
    setBusy("reading")
    try {
      const { openFile } = await import("./core/open")
      const data =
        files.length === 1
          ? await openFile(file, m.untitled, controller.signal)
          : "invalid"
      if (controller.signal.aborted) return
      if (typeof data === "string") setError(data)
      else setBatch(data)
    } catch {
      if (!controller.signal.aborted) setError("invalid")
    } finally {
      if (!controller.signal.aborted) setBusy(undefined)
    }
  }
  function example() {
    picker.current?.focus()
    const items = [
      [m.sampleTitle, m.sampleBody, "post", "river-walk"],
      [m.samplePage, m.sampleAbout, "page", "about"],
    ].map(
      ([title, body, type, slug]) =>
        `<item><title><![CDATA[${title}]]></title><wp:post_type>${type}</wp:post_type><wp:post_name>${slug}</wp:post_name><wp:post_date>2026-05-12 09:30:00</wp:post_date><wp:status>publish</wp:status><content:encoded><![CDATA[<p>${body}</p>]]></content:encoded></item>`
    )
    const xml = `<rss xmlns:wp="http://wordpress.org/export/1.2/" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><wp:wxr_version>1.2</wp:wxr_version>${items.join("")}</channel></rss>`
    open([new File([xml], "wordpress.xml")])
  }
  async function saveAll(data: Batch) {
    const controller = new AbortController()
    task.current = controller
    setBusy("packing")
    setError(undefined)
    try {
      const zip = await createZip(
        data.notes.map(({ name, text }) => ({
          path: name,
          file: new File([text], name),
        })),
        0,
        controller.signal,
        () => {}
      )
      if (!controller.signal.aborted)
        downloadBlob(zip, "wordpress-markdown.zip")
    } catch {
      if (!controller.signal.aborted) setError("failed")
    }
    if (!controller.signal.aborted) setBusy(undefined)
  }
  const search = query.trim().toLocaleLowerCase(lang)
  const notes = batch?.notes ?? []
  const matches = search
    ? notes.filter((n) => n.title.toLocaleLowerCase(lang).includes(search))
    : notes
  const current = matches[index]
  const fmt = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere]">
      <FileDropPicker
        compactName
        name={name}
        accept=".xml,.wxr"
        multiple={false}
        formats="XML · WXR"
        icon={FileText}
        labels={m}
        buttonRef={picker}
        example={{ label: m.example, onClick: example }}
        onFiles={open}
      />
      {name && (
        <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className={bar}>
            <div
              role="status"
              className="flex flex-wrap items-center gap-3 font-medium"
            >
              {busy && m[busy]}
              {batch && (
                <>
                  <span>
                    {m.notes} · {fmt(batch.notes.length)}
                  </span>
                  {batch.skipped > 0 && (
                    <span>
                      {m.skipped} · {fmt(batch.skipped)}
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {batch && (
                <Button
                  variant="outline"
                  className={action}
                  disabled={!!busy}
                  onClick={() => saveAll(batch)}
                >
                  <Download data-icon="inline-start" />
                  {m.all}
                </Button>
              )}
              <Button
                variant="ghost"
                className={action}
                onClick={() => open([])}
              >
                {m.clear}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="text-destructive">
              {m[error]}
            </p>
          )}
          {batch && (
            <>
              <p className="text-muted-foreground">{m.scope}</p>
              {batch.notes.length > 1 && (
                <div className="grid min-w-0 gap-3 sm:grid-cols-[1fr_2fr]">
                  <Input
                    type="search"
                    autoComplete="off"
                    aria-label={m.search}
                    placeholder={m.search}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value)
                      setIndex(0)
                    }}
                    className="h-11 min-w-0 md:text-base"
                  />
                  {current ? (
                    <select
                      aria-label={m.select}
                      className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
                      value={index}
                      onChange={(e) => setIndex(Number(e.target.value))}
                    >
                      {matches.map(({ name, title }, i) => (
                        <option key={name} value={i}>
                          {name.split("-")[0]} · {title.slice(0, 180)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p role="status" className="self-center">
                      {m.matches}
                    </p>
                  )}
                </div>
              )}
              {current && <Preview key={current.name} note={current} m={m} />}
            </>
          )}
        </div>
      )}
    </div>
  )
}
