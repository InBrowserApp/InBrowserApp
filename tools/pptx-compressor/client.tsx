import { useEffect, useRef, useState, type RefObject } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/ui/radio-group"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText, Minimize2 } from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import type English from "./messages/en.json"
import type { Preset, Update } from "./types"

type Messages = typeof English
type State = Update | { kind: "working" }
const presets: Preset[] = ["high", "balanced", "small"]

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
      const active = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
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
      active.postMessage({ file, preset })
    } catch {
      stopWorker(worker)
      setState({ kind: "failed" })
    }
  }

  const busy = state?.kind === "working" || state?.kind === "progress"
  const ready =
    state?.kind === "ready" && file ? { output: state.output, file } : null
  const error =
    state?.kind === "failed" || state?.kind === "invalid" ? m[state.kind] : null
  const sizes = fileSizeFormatter(lang)
  const count = new Intl.NumberFormat(lang)
  const percentage = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  let status = ""
  if (state?.kind === "progress")
    status = m.progress
      .replace("{done}", count.format(state.done))
      .replace("{total}", count.format(state.total))
  else if (
    state?.kind === "working" ||
    state?.kind === "noPictures" ||
    state?.kind === "noSavings"
  )
    status = m[state.kind]

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        accept=".pptx"
        formats=".pptx"
        icon={FileText}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={select}
      />
      <div className="space-y-2">
        <h2 className="text-sm font-medium" id="pptx-compression-quality">
          {m.imageQuality}
        </h2>
        <RadioGroup
          aria-labelledby="pptx-compression-quality"
          value={preset}
          onValueChange={(value) => {
            clearResult()
            setPreset(value as Preset)
          }}
          className="grid gap-2 sm:grid-cols-3"
        >
          {presets.map((option) => (
            <Label
              key={option}
              htmlFor={`pptx-quality-${option}`}
              data-selected={preset === option || undefined}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border bg-card px-3 py-2 wrap-anywhere data-[selected=true]:border-primary"
            >
              <RadioGroupItem
                id={`pptx-quality-${option}`}
                value={option}
                className="shrink-0"
              />
              {m[option]}
            </Label>
          ))}
        </RadioGroup>
      </div>
      {ready ? (
        <div className="space-y-3 rounded-xl border bg-card p-4">
          <dl className="grid grid-cols-3 gap-3 text-sm">
            <div className="min-w-0 space-y-1">
              <dt className="text-muted-foreground">{m.originalSize}</dt>
              <dd>
                <bdi>{sizes(ready.file.size)}</bdi>
              </dd>
            </div>
            <div className="min-w-0 space-y-1">
              <dt className="text-muted-foreground">{m.compressedSize}</dt>
              <dd>
                <bdi>{sizes(ready.output.size)}</bdi>
              </dd>
            </div>
            <div className="min-w-0 space-y-1">
              <dt className="text-muted-foreground">{m.sizeSaved}</dt>
              <dd className="font-semibold">
                <bdi>
                  {percentage.format(
                    (ready.file.size - ready.output.size) / ready.file.size
                  )}
                </bdi>
              </dd>
            </div>
          </dl>
          <div className="[&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal">
            <DocumentDownload
              file={ready.output}
              filename={`${ready.file.name.replace(/\.pptx$/i, "") || "presentation"}-compressed.pptx`}
              label={m.download}
              focusOnReady
            />
          </div>
        </div>
      ) : (
        <Button
          type="button"
          className="min-h-11 aria-disabled:opacity-50"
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
      <p role="status" className="text-sm text-muted-foreground empty:sr-only">
        {status}
      </p>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
