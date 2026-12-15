import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ArrowRight,
  Braces,
  Download,
  Eraser,
  ListTree,
  Sparkles,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/convert"
import type Messages from "./messages/en.json"

const records = ['{"id":101,"event":"open"}', '{"id":102,"event":"save"}']
const examples = {
  JSON: `[\n  ${records.join(",\n  ")}\n]`,
  JSONL: records.join("\n"),
}
const target = { JSON: "JSONL", JSONL: "JSON" } as const
const icons = { JSON: Braces, JSONL: ListTree }
const previewLimit = 32_000
const editor =
  "h-44 min-w-0 field-sizing-fixed resize-y font-mono leading-6 placeholder:whitespace-normal sm:h-60 rtl:placeholder:text-right"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

type State = Result | { kind: "working" | "failed" | "readError" }

export default function JsonJsonlConverter({
  messages: m,
  lang,
}: Readonly<{ messages: typeof Messages; lang: string }>) {
  const id = useId()
  const [{ input, from, filename }, setSource] = useState<
    Request & { filename: string }
  >({
    input: "",
    from: "JSON",
    filename: "",
  })
  const [state, setState] = useState<State | null>(null)
  const fileImport = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const task = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )

  function edit(text: string, format = from, name = filename) {
    fileImport.cancel()
    task.cancel()
    setState(null)
    setSource({ input: text, from: format, filename: name })
  }

  function run(text = input, format = from, name = filename) {
    edit(text, format, name)
    setState({ kind: "working" })
    task.run({ input: text, from: format }, setState, () =>
      setState({ kind: "failed" })
    )
  }

  function open(file: File) {
    task.cancel()
    setState({ kind: "working" })
    const format = /\.(jsonl|ndjson)$/i.test(file.name)
      ? "JSONL"
      : /\.json$/i.test(file.name)
        ? "JSON"
        : from
    void fileImport.read(
      file,
      (text) => run(text, format, file.name),
      () => setState({ kind: "readError" })
    )
  }

  const to = target[from]
  const InputIcon = icons[from]
  const OutputIcon = icons[to]
  const result = state?.kind === "success" ? state : null
  const busy = state?.kind === "working"
  const hasSource = !!(input || filename)
  const numbers = new Intl.NumberFormat(lang)
  const error =
    state && state.kind !== "success" && state.kind !== "working"
      ? "line" in state
        ? m[state.kind].replace("{line}", numbers.format(state.line))
        : m[state.kind]
      : ""
  const summary = result
    ? result.text
      ? m.summary.replace("{count}", numbers.format(result.count))
      : m.zero
    : ""
  const emptyFile = result?.text === ""

  function download(text: string) {
    const name = filename.replace(/\.[^.]+$/, "") || "converted"
    const type = to === "JSON" ? "application/json" : "application/x-ndjson"
    downloadBlob(
      new Blob([text], { type: type + ";charset=utf-8" }),
      name + "." + to.toLowerCase()
    )
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={m.direction}
          dir="ltr"
          className="inline-flex gap-1 rounded-xl bg-muted p-1"
        >
          {(["JSON", "JSONL"] as const).map((format) => (
            <Button
              key={format}
              type="button"
              size="sm"
              className="min-h-9 transition-transform"
              variant={format === from ? "default" : "ghost"}
              aria-pressed={format === from}
              onClick={() => {
                if (format !== from) edit(input, format)
              }}
            >
              {format} → {target[format]}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 [&_button]:min-h-9">
          <ToolOpenTextFile
            accept=".json,.jsonl,.ndjson,.txt"
            label={m.openFile}
            onFile={open}
          />
          <Button
            type="button"
            variant="ghost"
            onClick={() =>
              hasSource ? edit("", from, "") : run(examples[from])
            }
          >
            {hasSource ? (
              <Eraser aria-hidden="true" />
            ) : (
              <Sparkles aria-hidden="true" />
            )}
            {hasSource ? m.clear : m.example}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <section className={panel}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex shrink-0 items-center gap-2 font-semibold">
              <InputIcon aria-hidden="true" className="size-4 shrink-0" />
              <label htmlFor={id}>{m.input.replace("{format}", from)}</label>
            </h2>
            {filename && (
              <bdi
                title={filename}
                className="truncate text-sm text-muted-foreground"
              >
                {filename}
              </bdi>
            )}
          </div>
          <Textarea
            id={id}
            dir="ltr"
            wrap="off"
            className={editor}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            value={input}
            placeholder={from === "JSON" ? m.jsonHint : m.jsonlHint}
            aria-invalid={!!error}
            aria-describedby={error ? id + "-error" : undefined}
            onChange={(event) => edit(event.currentTarget.value)}
          />
          {error && (
            <p
              role="alert"
              id={id + "-error"}
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <Button
            type="button"
            className="min-h-9 justify-self-start"
            disabled={busy || !input.trim()}
            onClick={() => run()}
          >
            {m.convert.replace("{format}", to)}
            <ArrowRight
              aria-hidden="true"
              data-icon="inline-end"
              className="rotate-90 md:rotate-0 rtl:md:rotate-180"
            />
          </Button>
        </section>
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-semibold">
              <OutputIcon aria-hidden="true" className="size-4 shrink-0" />
              <label htmlFor={id + "-output"}>
                {m.output.replace("{format}", to)}
              </label>
            </h2>
            <span role="status" className="text-sm text-muted-foreground">
              {busy ? m.working : summary}
            </span>
          </div>
          <Textarea
            id={id + "-output"}
            className={editor}
            dir="ltr"
            wrap="off"
            readOnly
            value={result?.text.slice(0, previewLimit) ?? ""}
            placeholder={emptyFile ? "" : m.empty.replace("{format}", to)}
          />
          {result && result.text.length > previewLimit && (
            <p className="text-sm text-muted-foreground">{m.preview}</p>
          )}
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={result ? "ready" : "idle"}
              value={result?.text ?? ""}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              size="sm"
              className="min-h-9"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-9"
              disabled={!result}
              onClick={result ? () => download(result.text) : undefined}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
