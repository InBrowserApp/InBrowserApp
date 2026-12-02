import { useEffect, useRef, useState, type RefObject } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FilePenLine, FileText, Table2 } from "@workspace/ui/icons"
import type { Update } from "./fill"
import type EnglishMessages from "./messages/en.json"

type Messages = typeof EnglishMessages
type State = Update | { kind: "working" }
type Input = "template" | "csv"

function stopWorker(worker: RefObject<Worker | null>) {
  const active = worker.current
  worker.current = null
  active?.terminate()
}

function stateMessage(state: State, m: Messages, lang: string) {
  if (state.kind === "progress") {
    const number = new Intl.NumberFormat(lang)
    return m.progress
      .replace("{done}", number.format(state.done))
      .replace("{total}", number.format(state.total))
  }
  if (state.kind === "missingFields") {
    const fields = new Intl.ListFormat(lang, { style: "short" }).format(
      state.fields.map((field) => `\u2068${field}\u2069`)
    )
    return m.missingFields.replace("{fields}", () => fields)
  }
  return m[state.kind]
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [files, setFiles] = useState<Record<Input, File | null>>({
    template: null,
    csv: null,
  })
  const [state, setState] = useState<State | null>(null)
  const worker = useRef<Worker | null>(null)
  const { template, csv } = files
  const working = state?.kind === "working" || state?.kind === "progress"
  const ready = state?.kind === "ready"
  const message = state && stateMessage(state, m, lang)
  const hasError = state && !working && !ready
  useEffect(() => () => stopWorker(worker), [])

  function select(input: Input, file: File) {
    stopWorker(worker)
    setFiles((previous) => ({ ...previous, [input]: file }))
    setState(null)
  }

  function generate() {
    if (!template || !csv || worker.current) return
    try {
      const active = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = active
      const update = (result: Update) => {
        if (worker.current !== active) return
        if (result.kind !== "progress") stopWorker(worker)
        setState(result)
      }
      active.onmessage = ({ data }: MessageEvent<Update>) => update(data)
      active.onerror = () => update({ kind: "failed" })
      setState({ kind: "working" })
      active.postMessage([template, csv])
    } catch {
      stopWorker(worker)
      setState({ kind: "failed" })
    }
  }

  const inputs = [
    {
      input: "template",
      heading: m.template,
      choose: m.chooseTemplate,
      format: ".docx",
      icon: FileText,
    },
    {
      input: "csv",
      heading: m.data,
      choose: m.chooseData,
      format: ".csv",
      icon: Table2,
    },
  ] as const

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {inputs.map(({ input, heading, choose, format, icon }) => (
          <section
            key={input}
            aria-label={heading}
            className="flex min-w-0 flex-col gap-2"
          >
            <h2 className="text-sm font-medium">{heading}</h2>
            <div className="flex-1">
              <FileDropPicker
                name={files[input]?.name ?? ""}
                compactName
                accept={format}
                formats={format}
                icon={icon}
                labels={{
                  chooseFile: choose,
                  changeFile: m.changeFile,
                  dropHint: m.dropHint,
                }}
                onFile={(file) => select(input, file)}
              />
            </div>
          </section>
        ))}
      </div>
      {ready ? (
        <div className="[&_a]:min-h-11">
          <DocumentDownload
            file={state.archive}
            filename="word-documents.zip"
            label={m.download}
            focusOnReady
          />
        </div>
      ) : (
        <Button
          type="button"
          className="min-h-11 aria-disabled:opacity-50"
          disabled={!template || !csv}
          aria-disabled={working || undefined}
          onClick={generate}
        >
          {working ? (
            <Spinner data-icon="inline-start" aria-hidden="true" />
          ) : (
            <FilePenLine data-icon="inline-start" aria-hidden="true" />
          )}
          {m.generate}
        </Button>
      )}
      <div
        role="status"
        className="text-sm text-muted-foreground empty:sr-only"
      >
        {!hasError && message}
      </div>
      {hasError ? (
        <Alert variant="destructive">
          <AlertTitle className="wrap-anywhere">{message}</AlertTitle>
        </Alert>
      ) : null}
    </div>
  )
}
