import { useEffect, useId, useRef, useState, type RefObject } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText, Minimize2 } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import {
  createOfficeWorker,
  type Format,
  type Preset,
  type Update,
} from "@workspace/office-compression"

type Messages = Record<
  | "chooseFile"
  | "changeFile"
  | "dropHint"
  | "imageQuality"
  | "high"
  | "balanced"
  | "small"
  | "compress"
  | "working"
  | "progress"
  | "download"
  | "originalSize"
  | "compressedSize"
  | "sizeSaved"
  | "noPictures"
  | "noSavings"
  | "invalid"
  | "signed"
  | "failed",
  string
>
type State = Update | { kind: "working" }
const fallback = { docx: "document", pptx: "presentation", xlsx: "workbook" }
const presets: Preset[] = ["high", "balanced", "small"]

function stopWorker(worker: RefObject<Worker | null>) {
  const active = worker.current
  worker.current = null
  active?.terminate()
}

function stateMessage(state: State, m: Messages, lang: string) {
  if (state.kind === "progress") {
    const count = new Intl.NumberFormat(lang)
    return m.progress
      .replace("{done}", count.format(state.done))
      .replace("{total}", count.format(state.total))
  }
  return state.kind === "ready" ? m.download : m[state.kind]
}

export function OfficeCompressor({
  format,
  messages: m,
  lang,
}: {
  format: Format
  messages: Messages
  lang: string
}) {
  const suffix = "-compressed." + format
  const qualityName = useId()
  const worker = useRef<Worker | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preset, setPreset] = useState<Preset>("balanced")
  const [state, setState] = useState<State | null>(null)
  useEffect(() => () => stopWorker(worker), [])

  function clearResult() {
    stopWorker(worker)
    setState(null)
  }

  function select(next: File) {
    clearResult()
    setFile(next)
  }

  function compress() {
    if (!file || worker.current) return
    try {
      const active = createOfficeWorker()
      worker.current = active
      const update = (next: Update) => {
        if (active !== worker.current) return
        if (next.kind !== "progress") stopWorker(worker)
        setState(next)
      }
      active.onmessage = ({ data }: MessageEvent<Update>) => update(data)
      const fail = () => update({ kind: "failed" })
      active.onerror = fail
      active.onmessageerror = fail
      setState({ kind: "working" })
      active.postMessage({ format, file, preset })
    } catch {
      stopWorker(worker)
      setState({ kind: "failed" })
    }
  }

  const busy = state?.kind === "working" || state?.kind === "progress"
  const ready =
    state?.kind === "ready" && file ? { output: state.output, file } : null
  const error =
    state?.kind === "failed" ||
    state?.kind === "invalid" ||
    state?.kind === "signed"
  const message = state && stateMessage(state, m, lang)
  const sizes = fileSizeFormatter(lang)
  const percentage = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const saved = ready ? ready.file.size - ready.output.size : 0
  const metrics =
    ready &&
    ([
      [m.originalSize, sizes(ready.file.size)],
      [m.compressedSize, sizes(ready.output.size)],
      [
        m.sizeSaved,
        saved / ready.file.size < 0.001
          ? sizes(saved)
          : percentage.format(saved / ready.file.size),
        true,
      ],
    ] as const)

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        accept={"." + format}
        formats={"." + format}
        icon={FileText}
        labels={m}
        onFile={select}
      />
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-medium">{m.imageQuality}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {presets.map((option) => (
            <Label
              key={option}
              data-selected={preset === option || undefined}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border bg-card px-3 py-2 wrap-anywhere focus-within:ring-2 focus-within:ring-ring data-[selected=true]:border-primary"
            >
              <input
                type="radio"
                name={qualityName}
                value={option}
                checked={preset === option}
                onChange={() => {
                  clearResult()
                  setPreset(option)
                }}
                className="size-4 shrink-0 accent-primary"
              />
              {m[option]}
            </Label>
          ))}
        </div>
      </fieldset>
      {ready ? (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          <dl className="grid gap-3 text-sm min-[361px]:grid-cols-3">
            {metrics?.map(([label, value, emphasis]) => (
              <div
                key={label}
                className="flex min-w-0 items-baseline justify-between gap-2 min-[361px]:flex-col min-[361px]:items-start min-[361px]:gap-1"
              >
                <dt className="wrap-anywhere text-muted-foreground">{label}</dt>
                <dd
                  data-emphasis={emphasis}
                  className="shrink-0 whitespace-nowrap data-[emphasis=true]:font-semibold min-[361px]:mt-auto"
                >
                  <bdi>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <div className="[&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal">
            <DocumentDownload
              file={ready.output}
              filename={
                fitDownloadName(
                  ready.file.name.slice(0, -5) || fallback[format],
                  suffix.length
                ) + suffix
              }
              label={m.download}
              focusOnReady
            />
          </div>
        </div>
      ) : (
        <Button
          type="button"
          className="h-auto min-h-11 max-w-full whitespace-normal aria-disabled:opacity-50"
          disabled={!file}
          aria-disabled={busy || undefined}
          onClick={compress}
        >
          {busy ? (
            <Spinner aria-hidden="true" />
          ) : (
            <Minimize2 data-icon="inline-start" aria-hidden="true" />
          )}
          {m.compress}
        </Button>
      )}
      <p
        role="status"
        className={
          ready ? "sr-only" : "text-sm text-muted-foreground empty:sr-only"
        }
      >
        {!error && message}
      </p>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
