import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Options } from "./convert"
import { inspect, maxBytes } from "./text"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function Client({ messages: m }: { messages: Messages }) {
  const id = useId()
  const [text, setText] = useState("")
  const [filename, setFilename] = useState("document.docx")
  const [mono, setMono] = useState(false)
  const [letter, setLetter] = useState(false)
  const [status, setStatus] = useState<
    | "loading"
    | "reading"
    | "working"
    | "ready"
    | "readError"
    | "limit"
    | "failed"
    | null
  >("loading")
  const busy =
    status === "loading" || status === "reading" || status === "working"
  const downloadButton = useRef<HTMLButtonElement>(null)
  useEffect(() => setStatus(null), [])
  useEffect(() => {
    if (
      (status === "ready" || status === "failed") &&
      document.activeElement === document.body
    )
      downloadButton.current?.focus({ preventScroll: true })
  }, [status])
  const problem = useMemo(() => inspect(text), [text])
  const error =
    status === "failed" || status === "readError" || status === "limit"
      ? status
      : problem === "readError"
        ? "invalidText"
        : problem
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const { run } = useWorkerTask<Options, Blob | null>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function edit(source: string, name = filename) {
    setText(source)
    setFilename(name)
    setStatus(null)
  }
  function open(file: File) {
    if (file.size > maxBytes) return setStatus("limit")
    setStatus("reading")
    void importer.read(
      file,
      (source) => {
        const issue = inspect(source)
        if (issue || !source.trim()) return setStatus(issue || "readError")
        const stem = file.name.replace(/\.txt$/i, "").trim() || "document"
        edit(source, fitDownloadName(stem + ".docx"))
      },
      () => setStatus("readError")
    )
  }
  function download() {
    setStatus("working")
    function finish(blob: Blob | null) {
      if (blob) downloadBlob(blob, filename)
      setStatus(blob ? "ready" : "failed")
    }
    run({ text, mono, letter }, finish, () => finish(null))
  }
  return (
    <fieldset
      disabled={busy}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.5fr_1fr]"
    >
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.source}
          </label>
          <ToolOpenTextFile
            size="sm"
            accept=".txt,text/plain"
            label={m.open}
            onFile={open}
          />
        </div>
        <Textarea
          id={id}
          dir="auto"
          value={text}
          spellCheck={false}
          placeholder={m.paste}
          wrap={text.length > 65536 ? "off" : "soft"}
          onChange={(e) => edit(e.target.value)}
          className={
            "field-sizing-fixed h-52 resize-y text-base [unicode-bidi:plaintext] lg:h-72 " +
            (mono ? "font-mono" : "font-sans")
          }
          aria-invalid={!!problem}
          aria-describedby={problem ? id + "error" : undefined}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => edit(text ? "" : m.sample, "document.docx")}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
          {status === "reading" && <Spinner />}
        </div>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="grid min-w-0 grid-cols-2 gap-2">
          <legend className="mb-3 font-medium">{m.paper}</legend>
          {[false, true].map((v) => (
            <label
              key={String(v)}
              className="flex min-h-11 items-center gap-2 rounded-lg border p-2 text-sm has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                name={id + "paper"}
                checked={letter === v}
                onChange={() => {
                  setLetter(v)
                  setStatus(null)
                }}
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
              />
              {v ? m.letter : "A4"}
            </label>
          ))}
        </fieldset>
        <label className="flex items-center gap-2 text-sm font-medium">
          <Checkbox
            checked={mono}
            onCheckedChange={(v) => {
              setMono(v === true)
              setStatus(null)
            }}
          />
          {m.mono}
        </label>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 gap-3 border-t pt-4">
          <bdi className="text-sm">{filename}</bdi>
          <Button
            ref={downloadButton}
            disabled={!text.trim() || !!problem}
            onClick={download}
            className="h-auto min-h-11 whitespace-normal"
          >
            {status === "working" ? <Spinner /> : <Download />}
            {status === "working" ? m.working : m.download}
          </Button>
          <p role="status" className="text-sm text-muted-foreground">
            {status === "ready" && m.ready}
          </p>
        </div>
      </div>
    </fieldset>
  )
}
