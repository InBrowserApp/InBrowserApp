import { useEffect, useId, useRef, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Code, FileJson2, LoaderCircle, Minimize2 } from "@workspace/ui/icons"

import { ResultPanel } from "./components/result-panel"
import {
  acceptedFiles,
  formatForFile,
  formats,
  type Format,
} from "./core/formats"
import { samples } from "./samples"
import type { Messages } from "./messages"
import type { Reply, Request } from "./workers/minifier.worker"

type State =
  | { kind: "idle" }
  | { kind: "working" }
  | { kind: "ready"; output: string }
  | { kind: "error"; reason: "fileError" | "minifyError"; detail?: string }

export default function CodeMinifier({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const inputId = useId()
  const hintId = useId()
  const errorId = useId()
  const importer = useTextFileImport()
  const worker = useRef<Worker | null>(null)
  const [format, setFormat] = useState<Format>("html")
  const [source, setSource] = useState("")
  const [sourceName, setSourceName] = useState<string>()
  const [state, setState] = useState<State>({ kind: "idle" })
  const busy = state.kind === "working"
  const error = state.kind === "error" ? state : undefined

  useEffect(
    () => () => {
      worker.current?.terminate()
    },
    []
  )

  function stopWorker() {
    worker.current?.terminate()
    worker.current = null
  }

  function resetOutput() {
    stopWorker()
    setState({ kind: "idle" })
  }

  function changeSource(value: string, fileName?: string) {
    importer.cancel()
    resetOutput()
    setSource(value)
    setSourceName(fileName)
    const detected = fileName && formatForFile(fileName)
    if (detected) setFormat(detected)
  }

  function runMinifier() {
    importer.cancel()
    stopWorker()
    try {
      const job = new Worker(
        new URL("./workers/minifier.worker.ts", import.meta.url),
        { type: "module" }
      )
      worker.current = job
      function finish(reply: Reply) {
        if (worker.current !== job) return
        stopWorker()
        setState(
          "output" in reply
            ? { kind: "ready", output: reply.output }
            : { kind: "error", reason: "minifyError", detail: reply.error }
        )
      }
      job.onmessage = (event: MessageEvent<Reply>) => finish(event.data)
      job.onerror = (event) => finish({ error: event.message })
      setState({ kind: "working" })
      job.postMessage({ source, format } satisfies Request)
    } catch (reason) {
      stopWorker()
      setState({ kind: "error", reason: "minifyError", detail: String(reason) })
    }
  }

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label={messages.language}
        className="flex flex-wrap gap-2"
      >
        {formats.map((value) => (
          <Button
            type="button"
            key={value}
            size="sm"
            aria-pressed={value === format}
            variant={value === format ? "secondary" : "outline"}
            onClick={() => {
              if (value === format) return
              importer.cancel()
              resetOutput()
              setFormat(value)
            }}
          >
            {messages[value]}
          </Button>
        ))}
      </div>
      <div className="grid min-w-0 gap-3 md:grid-cols-2">
        <form
          className="min-w-0"
          onSubmit={(event) => {
            event.preventDefault()
            runMinifier()
          }}
        >
          <ToolPanelCard>
            <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
              <div className="min-w-0 space-y-1">
                <FieldLabel htmlFor={inputId}>
                  <Code
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                  {messages.source}
                </FieldLabel>
                {sourceName && (
                  <p className="text-xs wrap-anywhere text-muted-foreground">
                    <bdi>{sourceName}</bdi>
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                <ToolOpenTextFile
                  accept={acceptedFiles}
                  label={messages.openFile}
                  size="sm"
                  onFile={(file) => {
                    resetOutput()
                    void importer.read(
                      file,
                      (value) => changeSource(value, file.name),
                      () => setState({ kind: "error", reason: "fileError" })
                    )
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => changeSource(samples[format])}
                >
                  <FileJson2 aria-hidden="true" data-icon="inline-start" />
                  {messages.useSample}
                </Button>
              </div>
            </CardHeader>
            <ToolPanelCardContent>
              <Field data-invalid={Boolean(error) || undefined}>
                <Textarea
                  id={inputId}
                  value={source}
                  dir="ltr"
                  spellCheck={false}
                  autoCapitalize="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                  className="[field-sizing:fixed] h-48 resize-y font-mono"
                  onChange={(event) => {
                    importer.cancel()
                    resetOutput()
                    setSource(event.target.value)
                  }}
                />
                <FieldDescription id={hintId}>
                  {messages.sourceHint}
                </FieldDescription>
                {error && (
                  <FieldError id={errorId}>
                    <p>{messages[error.reason]}</p>
                    {error.detail && (
                      <p
                        dir="ltr"
                        className="mt-1 font-mono text-xs wrap-anywhere whitespace-pre-wrap"
                      >
                        {error.detail}
                      </p>
                    )}
                  </FieldError>
                )}
              </Field>
            </ToolPanelCardContent>
            <ToolPanelCardFooter className="border-t py-3">
              <Button
                type="submit"
                disabled={!source.trim() || busy}
                aria-busy={busy}
              >
                {busy ? (
                  <LoaderCircle
                    aria-hidden="true"
                    data-icon="inline-start"
                    className="animate-spin"
                  />
                ) : (
                  <Minimize2 aria-hidden="true" data-icon="inline-start" />
                )}
                {busy ? messages.working : messages.minify}
              </Button>
            </ToolPanelCardFooter>
          </ToolPanelCard>
        </form>
        <ResultPanel
          source={source}
          output={state.kind === "ready" ? state.output : undefined}
          format={format}
          sourceName={sourceName}
          lang={lang}
          messages={messages}
        />
      </div>
    </div>
  )
}
