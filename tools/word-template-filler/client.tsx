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

function stopWorker(worker: RefObject<Worker | null>) {
  const active = worker.current
  worker.current = null
  active?.terminate()
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [files, setFiles] = useState<readonly [File | null, File | null]>([
    null,
    null,
  ])
  const [state, setState] = useState<State | null>(null)
  const worker = useRef<Worker | null>(null)
  const [template, csv] = files
  const working = state?.kind === "working" || state?.kind === "progress"
  useEffect(() => () => stopWorker(worker), [])

  function select(side: number, file: File) {
    stopWorker(worker)
    setFiles(([previousTemplate, previousCsv]) =>
      side === 0 ? [file, previousCsv] : [previousTemplate, file]
    )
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
      heading: m.template,
      choose: m.chooseTemplate,
      format: ".docx",
      icon: FileText,
    },
    { heading: m.data, choose: m.chooseData, format: ".csv", icon: Table2 },
  ]
  let error: string | null = null
  let status: string | null = null
  if (state?.kind === "progress") {
    const number = new Intl.NumberFormat(lang)
    status = m.progress
      .replace("{done}", number.format(state.done))
      .replace("{total}", number.format(state.total))
  } else if (state?.kind === "working" || state?.kind === "ready") {
    status = m[state.kind]
  } else if (state?.kind === "missingFields") {
    const fields = new Intl.ListFormat(lang, { style: "short" }).format(
      state.fields.map((field) => `\u2068${field}\u2069`)
    )
    error = m.missingFields.replace("{fields}", () => fields)
  } else if (state) {
    error = m[state.kind]
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {inputs.map(({ heading, choose, format, icon }, side) => (
          <section
            key={format}
            aria-label={heading}
            className="flex min-w-0 flex-col gap-2"
          >
            <h2 className="text-sm font-medium">{heading}</h2>
            <div className="flex-1">
              <FileDropPicker
                name={files[side]?.name ?? ""}
                compactName
                accept={format}
                formats={format}
                icon={icon}
                labels={{
                  chooseFile: choose,
                  changeFile: m.changeFile,
                  dropHint: m.dropHint,
                }}
                onFile={(file) => select(side, file)}
              />
            </div>
          </section>
        ))}
      </div>
      {state?.kind === "ready" ? (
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
        {status}
      </div>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle className="wrap-anywhere">{error}</AlertTitle>
        </Alert>
      ) : null}
    </div>
  )
}
