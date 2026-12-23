import { useId, useMemo, useRef, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Sparkles, Eraser, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { read, merge, breaks, separators, limit } from "./core/template"
import type english from "./messages/en.json"
export type Messages = typeof english
const sample = `Name,Order
Mina,0042
Alex,0075`
const previewLimit = 16384
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export default function CsvToTextTemplate({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [source, setSource] = useState("")
  const [status, setStatus] = useState<"large" | "fileError" | "reading">()
  const [template, setTemplate] = useState("")
  const editor = useRef<HTMLTextAreaElement>(null)
  const [between, setBetween] = useState<keyof typeof breaks>("blank")
  const [delimiter, setDelimiter] = useState("")
  const task = useTextFileImport(decode)
  const parsed = useMemo(() => read(source, delimiter), [source, delimiter])
  const table = parsed?.names && !status ? parsed : null
  const result = useMemo(
    () => (table ? merge(table, template, breaks[between]) : null),
    [table, template, between]
  )
  const error = parsed?.error
    ? parsed.error === "uneven"
      ? m.uneven.replace("{n}", parsed.row.toLocaleString(lang))
      : m[parsed.error]
    : ""
  const problem = result?.error
    ? result.error === "unknown"
      ? m.unknown.replace("{field}", () => result.field)
      : m[result.error]
    : ""
  const output = result?.text ?? ""
  function insert(name: string) {
    const node = editor.current!
    node.focus()
    node.setRangeText(
      "{{" + name + "}}",
      node.selectionStart,
      node.selectionEnd,
      "end"
    )
    setTemplate(node.value)
  }
  const detected = Object.entries(separators).find(
    ([, value]) => value === parsed?.delimiter
  )?.[0] as keyof typeof separators | undefined
  function edit(text: string) {
    task.cancel()
    setSource(text)
    setStatus(undefined)
  }
  function open(file: File) {
    task.cancel()
    if (file.size > limit) {
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (text) => {
        edit(text)
        setDelimiter(/\.tsv$/i.test(file.name) ? "\t" : "")
      },
      () => setStatus("fileError")
    )
  }
  function download(text: string) {
    downloadBlob(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
      "records.txt"
    )
  }
  const clear = !!(source || template || status)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                edit(clear ? "" : sample)
                setTemplate(clear ? "" : m.sample)
                setBetween("blank")
                setDelimiter("")
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          className="field-sizing-fixed h-40 font-mono"
          placeholder={m.placeholder}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          dir="ltr"
          // Match the textarea's LF-only value so blur cannot rewrite imported CRLF data.
          value={source.replace(/\r\n?/g, "\n")}
          onChange={(e) => edit(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "error" : undefined}
        />
        {status && status !== "reading" && (
          <div className={actions + " justify-between"}>
            <p role="alert" className="text-sm text-destructive">
              {m[status]}
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setStatus(undefined)}
            >
              {m.close}
            </Button>
          </div>
        )}
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <div className="grid gap-3">
          <label className="grid min-w-0 gap-1 text-sm font-medium">
            {m.separator}
            <select
              className={select}
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
            >
              {Object.entries(separators).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof separators]}
                  {!value && detected ? " · " + m[detected] : ""}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>
      <section className={panel}>
        <label
          className="flex min-h-10 items-center font-medium"
          htmlFor={id + "template"}
        >
          {m.template}
        </label>
        <Textarea
          ref={editor}
          id={id + "template"}
          autoCapitalize="none"
          autoCorrect="off"
          className="field-sizing-fixed h-40"
          placeholder={m.pattern}
          value={template}
          aria-invalid={!!problem}
          aria-describedby={problem ? id + "problem" : undefined}
          onChange={(e) => setTemplate(e.target.value)}
        />
        {problem && (
          <p
            id={id + "problem"}
            className="text-sm text-destructive"
            role="alert"
          >
            {problem}
          </p>
        )}
        {table && (
          <div className="grid min-w-0 gap-2">
            <p className="text-sm text-muted-foreground">{m.insert}</p>
            <div className={actions + " max-h-40 overflow-auto p-1"}>
              {table.names.map((name) => (
                <Button
                  key={name}
                  variant="outline"
                  size="sm"
                  onClick={() => insert(name)}
                >
                  <bdi className="whitespace-pre-wrap">{name}</bdi>
                </Button>
              ))}
            </div>
          </div>
        )}
      </section>
      <section
        className={panel + " lg:col-span-2"}
        aria-busy={status === "reading"}
      >
        <div className={actions + " justify-between"}>
          <label className="font-medium" htmlFor={id + "output"}>
            {m.output}
          </label>
          <div className={actions}>
            <label className="flex flex-wrap items-center gap-2 text-sm">
              {m.between}
              <select
                className="h-10 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                value={between}
                onChange={(e) =>
                  setBetween(e.target.value as keyof typeof breaks)
                }
              >
                {Object.keys(breaks).map((k) => (
                  <option key={k} value={k}>
                    {m[k as keyof typeof breaks]}
                  </option>
                ))}
              </select>
            </label>
            <ToolCopyButton
              key={output}
              value={output}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              size="sm"
              disabled={!output}
              onClick={() => download(output)}
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        <Textarea
          dir="auto"
          id={id + "output"}
          className="field-sizing-fixed h-44"
          readOnly
          value={output.slice(0, previewLimit)}
          placeholder={result?.text === undefined ? m.empty : undefined}
          spellCheck={false}
        />

        {table && result?.text !== undefined && (
          <p className="text-sm text-muted-foreground" role="status">
            {m.count.replace("{rows}", table.rows.length.toLocaleString(lang))}{" "}
            {result.text.length > previewLimit && m.preview}
          </p>
        )}
      </section>
    </div>
  )
}
