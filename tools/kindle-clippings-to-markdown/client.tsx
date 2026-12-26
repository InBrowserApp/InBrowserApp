import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parse, limit, markdown } from "./core/clippings"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center justify-between gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:max-w-full [&_button]:whitespace-normal"
const placeholder =
  "Field Notes (A. Reed)\n- Your Highlight on page 12 | Added on April 4, 2025\n\nLook for the tide line.\n=========="
const sample =
  placeholder +
  `
Le jardin
- Votre signet à la page 7 | Ajouté le 6 avril 2025

==========
Field Notes (A. Reed)
- Your Note on page 12 | Added on April 8, 2025

Compare the same spot at low tide.
Check again in June.
==========`

async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function KindleClippingsToMarkdown({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [selected, select] = useState("")
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"reading" | "failed" | "large">()
  const task = useTextFileImport(decode)
  const parsed = useMemo(
    () => (status ? null : parse(source)),
    [source, status]
  )
  const problem = status ?? parsed?.error
  const clear = !!(source || status)
  const books = parsed?.books
  const output = books ? markdown(books, selected) : null
  const text = output?.text ?? ""
  const previewLimit = 12000
  const excerpt = source.length > 50000
  function edit(text: string) {
    select("")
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
      new Blob([text], { type: "text/markdown;charset=utf-8" }),
      "kindle-clippings.md"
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
              accept=".txt,text/plain"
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
          className="field-sizing-fixed h-72 font-mono text-base [tab-size:3] md:text-sm"
          placeholder={placeholder}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          dir="auto"
          readOnly={excerpt}
          value={(excerpt ? source.slice(0, previewLimit) : source).replace(
            /\r\n?/g,
            "\n"
          )}
          onChange={(e) => edit(e.target.value)}
          aria-describedby={id + "hint"}
        />
        {excerpt && (
          <p className="text-sm text-muted-foreground">{m.excerpt}</p>
        )}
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
              setStatus(undefined)
              document.getElementById(id)?.focus()
            }}
          >
            {m.back}
          </Button>
        )}
        {parsed?.skipped?.length ? (
          <p className="text-sm text-destructive" role="status">
            {m.skipped}{" "}
            <bdi dir="ltr">
              {parsed.skipped
                .slice(0, 12)
                .map((n) => "#" + n)
                .join(", ")}
              {parsed.skipped.length > 12 ? "…" : ""}
            </bdi>
          </p>
        ) : null}
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </section>
      <section className={panel}>
        <div className={actions}>
          <label htmlFor={id + "out"} className="font-medium">
            {m.preview}
          </label>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={text}
              value={text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failedCopy}
            />
            <Button size="sm" onClick={download} disabled={!text}>
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {books && output && (
          <>
            <div className="grid gap-1.5 text-sm">
              <label htmlFor={id + "book"} className="font-medium">
                {m.book}
              </label>
              <select
                id={id + "book"}
                className="h-11 w-full min-w-0 truncate rounded-md border bg-background px-3 text-base"
                value={selected}
                onChange={(e) => select(e.target.value)}
              >
                <option value="">{m.all}</option>
                {Array.from(books.keys(), (title) => (
                  <option key={title} value={title} dir="auto">
                    {title}
                  </option>
                ))}
              </select>
            </div>
            <dl
              className="flex flex-wrap gap-x-6 gap-y-1 text-sm"
              role="status"
            >
              <div className="flex gap-2">
                <dt>{m.books}</dt>
                <dd className="font-medium">
                  {books.size.toLocaleString(lang)}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt>{m.entries}</dt>
                <dd className="font-medium">
                  {output.count.toLocaleString(lang)}
                </dd>
              </div>
            </dl>
          </>
        )}
        <Textarea
          className="field-sizing-fixed h-72 font-mono text-base md:text-sm"
          readOnly
          spellCheck={false}
          id={id + "out"}
          placeholder={m.empty}
          value={text.slice(0, previewLimit)}
          dir="ltr"
        />
        {text.length > previewLimit && (
          <p className="text-sm text-muted-foreground">{m.truncated}</p>
        )}
      </section>
    </div>
  )
}
