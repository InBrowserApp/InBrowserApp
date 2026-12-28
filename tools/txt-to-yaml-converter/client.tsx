import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { convert, maxBytes, type Mode } from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const editor = "field-sizing-fixed h-44 resize-y font-mono text-base md:h-64"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const example = "001\ntrue\nNorth: blue"

export default function TxtToYamlConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [mode, setMode] = useState<Mode>("list")
  const [filename, setFilename] = useState("text.yaml")
  const [status, setStatus] = useState<
    "reading" | "limit" | "readError" | null
  >(null)
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const result = useMemo(() => convert(source, mode), [source, mode])
  const yaml = status === "reading" ? "" : (result.yaml ?? "")
  const error = status === "reading" ? null : (status ?? result.error)

  function edit(text: string, name = filename) {
    importer.cancel()
    setStatus(null)
    setFilename(name)
    setSource(text)
  }

  function open(file: File) {
    importer.cancel()
    if (file.size > maxBytes) return setStatus("limit")
    setStatus("reading")
    void importer.read(
      file,
      (text) => {
        if (!text || text.includes("\0")) return setStatus("readError")
        const stem = file.name.replace(/\.txt$/i, "").trim() || "text"
        edit(text.replace(/\r\n?/g, "\n"), fitDownloadName(stem + ".yaml"))
      },
      () => setStatus("readError")
    )
  }

  return (
    <div
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
      data-suppress-language-suggestion={!!source || undefined}
    >
      <section className={panel}>
        <div className={bar}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <ToolOpenTextFile
              label={m.open}
              accept=".txt,text/plain"
              size="sm"
              onFile={open}
            />
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                edit(source || status ? "" : example, "text.yaml")
                input.current?.focus()
              }}
            >
              {source || status ? <Eraser /> : <BookOpen />}
              {source || status ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          autoComplete="off"
          aria-invalid={!!result.error}
          aria-describedby={error ? id + "error" : undefined}
          ref={input}
          className={editor}
          dir="auto"
          value={source}
          spellCheck={false}
          placeholder={m.paste}
          onPaste={({ currentTarget: field }) => {
            if (
              field.selectionStart === 0 &&
              field.selectionEnd === source.length
            )
              setFilename("text.yaml")
          }}
          onChange={(e) =>
            edit(e.target.value, e.target.value ? filename : "text.yaml")
          }
        />
        {status === "reading" && <p role="status">{m.reading}</p>}
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <label className="grid gap-1.5 text-sm font-medium">
          {m.mode}
          <select
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="list">{m.list}</option>
            <option value="block">{m.block}</option>
          </select>
        </label>
        <p className="text-sm text-muted-foreground">
          {mode === "list" ? m.listHint : m.blockHint}
        </p>
      </section>
      <section className={panel}>
        <div className={bar}>
          <label htmlFor={id + "out"} className="font-medium">
            {m.output}
          </label>
          <ToolCopyButton
            key={yaml}
            value={yaml}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <Textarea
          id={id + "out"}
          readOnly
          dir="ltr"
          className={editor}
          spellCheck={false}
          placeholder={m.empty}
          value={yaml}
        />
        <Button
          disabled={!yaml}
          className={action}
          onClick={() =>
            downloadBlob(
              new Blob([yaml], { type: "application/yaml;charset=utf-8" }),
              filename
            )
          }
        >
          <Download />
          {m.download}
        </Button>
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </section>
    </div>
  )
}
