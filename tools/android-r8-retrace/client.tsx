import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText, TriangleAlert } from "@workspace/ui/icons"
import { example } from "./example"
import type English from "./messages/en.json"
import type { Request, Response } from "./retrace.worker"

type Messages = Omit<
  typeof English,
  | "aboutTitle"
  | "about"
  | "mappingTitle"
  | "mapping"
  | "resultsTitle"
  | "results"
>
type Result =
  | { kind: "busy" | "failed" }
  | { kind: "ready"; text: string; partial: boolean }

export default function Client({ messages: m }: { messages: Messages }) {
  const [mapping, setMapping] = useState<File | null>(null)
  const [trace, setTrace] = useState("")
  const [result, setResult] = useState<Result | null>(null)
  const active = useRef<Worker | null>(null)

  useEffect(() => () => active.current?.terminate(), [])

  function resetResult() {
    active.current?.terminate()
    active.current = null
    setResult(null)
  }

  function run(file: File, text: string) {
    resetResult()
    try {
      const worker = new Worker(
        new URL("./retrace.worker.ts", import.meta.url),
        { type: "module" }
      )
      active.current = worker
      setResult({ kind: "busy" })
      function finish(next: Result) {
        if (active.current !== worker) return
        worker.terminate()
        active.current = null
        setResult(next)
      }
      worker.onmessage = ({ data }: MessageEvent<Response>) => {
        finish(
          "output" in data
            ? { kind: "ready", text: data.output, partial: data.partial }
            : { kind: "failed" }
        )
      }
      worker.onerror = () => finish({ kind: "failed" })
      worker.postMessage({ mapping: file, trace: text } satisfies Request)
    } catch {
      resetResult()
      setResult({ kind: "failed" })
    }
  }

  function tryExample() {
    const file = new File([example.mapping], "example.mapping.txt")
    setMapping(file)
    setTrace(example.trace)
    run(file, example.trace)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={mapping?.name ?? ""}
        accept=".txt,.map"
        formats="mapping.txt"
        example={!trace ? { label: m.example, onClick: tryExample } : undefined}
        icon={FileText}
        labels={{
          chooseFile: m.chooseMapping,
          changeFile: m.changeMapping,
          dropHint: m.dropHint,
          privacy: m.privacy,
        }}
        onFile={(file) => {
          resetResult()
          setMapping(file)
        }}
      />
      <p role="status" className="sr-only">
        {result?.kind === "busy"
          ? m.working
          : result?.kind === "ready"
            ? m.output
            : ""}
      </p>
      <section className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground sm:p-5">
        <label htmlFor="r8-trace" className="text-base font-semibold">
          {m.input}
        </label>
        <Textarea
          id="r8-trace"
          dir="ltr"
          spellCheck={false}
          value={trace}
          placeholder={m.placeholder}
          className="field-sizing-fixed h-56 resize-y font-mono sm:h-64 sm:text-sm"
          onChange={(event) => {
            resetResult()
            setTrace(event.currentTarget.value)
          }}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button
            className="h-auto min-h-11 whitespace-normal sm:min-h-8"
            disabled={!mapping || !trace.trim() || result?.kind === "busy"}
            onClick={() => {
              if (mapping) run(mapping, trace)
            }}
          >
            {result?.kind === "busy" && (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            )}
            {result?.kind === "busy" ? m.working : m.retrace}
          </Button>
        </div>
        {result?.kind === "failed" && (
          <Alert variant="destructive">
            <TriangleAlert aria-hidden="true" />
            <AlertDescription>{m.failed}</AlertDescription>
          </Alert>
        )}
      </section>
      {result?.kind === "ready" && (
        <section className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="r8-result" className="text-base font-semibold">
              {m.output}
            </label>
            <ToolCopyButton
              value={result.text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              size="default"
              className="h-auto min-h-11 max-w-full py-2 whitespace-normal sm:min-h-8"
            />
          </div>
          <Textarea
            id="r8-result"
            dir="ltr"
            spellCheck={false}
            readOnly
            value={result.text}
            className="field-sizing-fixed h-56 resize-y font-mono sm:h-64 sm:text-sm"
          />
          {(result.partial || result.text.trimEnd() === trace.trimEnd()) && (
            <p role="status" className="text-sm text-muted-foreground">
              {result.partial ? m.partial : m.unchanged}
            </p>
          )}
        </section>
      )}
    </div>
  )
}
