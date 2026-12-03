import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eye, Upload } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  inches,
  labelsToPdf,
  printerDensities,
  readZplFile,
  renderLabels,
  sample,
} from "./render-labels"
import type { Dpi, Preview, Unit } from "./render-labels"
import { LabelPreview } from "./label-preview"
import type { Busy } from "./label-preview"
import type { Messages } from "./messages"

const defaultMedia = {
  width: "4",
  height: "6",
  unit: "in",
  dpi: 203,
} satisfies Media
type Media = { width: string; height: string; unit: Unit; dpi: Dpi }

const selectStyle =
  "h-9 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring md:text-sm"

export default function ZplViewer({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const sourceId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const [source, setSource] = useState("")
  const [filename, setFilename] = useState("")
  const [media, setMedia] = useState<Media>(defaultMedia)
  const { width, height, unit, dpi } = media
  const [result, setResult] = useState<{
    preview: Preview
    source: string
    media: Media
  } | null>(null)
  const [page, setPage] = useState(0)
  const [busy, setBusy] = useState<Busy>(null)
  const [error, setError] = useState("")
  const current =
    result?.source === source &&
    result.media.width === width &&
    result.media.height === height &&
    result.media.unit === unit &&
    result.media.dpi === dpi
      ? result.preview
      : null

  async function preview(input: string | File, target = media) {
    setError("")
    setBusy("preview")
    try {
      const code =
        typeof input === "string"
          ? input
          : await readZplFile(input).catch(() => null)
      if (code === null) {
        setError(messages.fileError)
        return
      }
      if (typeof input !== "string") {
        setSource(code)
        setFilename(input.name)
      }
      setResult(null)
      setPage(0)
      const next = await renderLabels(
        code,
        target.width,
        target.height,
        target.unit,
        target.dpi
      )
      if ("error" in next) setError(messages[next.error])
      else setResult({ preview: next, source: code, media: target })
    } catch {
      setError(messages.renderError)
    } finally {
      setBusy(null)
    }
  }

  function useSample() {
    setSource(sample)
    setFilename("")
    setMedia(defaultMedia)
    void preview(sample, defaultMedia)
  }

  function changeMedia(patch: Partial<Media>) {
    setMedia({ ...media, ...patch })
    setError("")
  }

  function changeUnit(next: Unit) {
    const scale = next === "mm" ? 25.4 : 1
    const convert = (value: string) =>
      value ? String(Number((inches(value, unit) * scale).toFixed(4))) : ""
    changeMedia({ width: convert(width), height: convert(height), unit: next })
  }

  async function download({ labels, pageSize }: Preview) {
    setError("")
    setBusy("download")
    try {
      const pdf = await labelsToPdf(labels, pageSize)
      const stem = filename.replace(/\.[^.]+$/, "") || "labels"
      downloadBlob(pdf, `${stem}.pdf`)
    } catch {
      setError(messages.exportError)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
      <form
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
        onSubmit={(event) => {
          event.preventDefault()
          void preview(source)
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <input
            hidden
            ref={fileInput}
            type="file"
            accept=".zpl,.txt,.prn,text/plain"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void preview(file)
            }}
          />
          <Button
            type="button"
            variant="outline"
            disabled={busy !== null}
            onClick={() => fileInput.current?.click()}
          >
            <Upload data-icon="inline-start" />
            {messages.openFile}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={busy !== null}
            onClick={useSample}
          >
            {messages.useSample}
          </Button>
        </div>

        <div className="grid gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <label htmlFor={sourceId} className="text-sm font-medium">
              {messages.source}
            </label>
            {filename && (
              <bdi className="min-w-0 text-xs [overflow-wrap:anywhere] text-muted-foreground">
                {filename}
              </bdi>
            )}
          </div>
          <Textarea
            id={sourceId}
            dir="ltr"
            wrap="off"
            spellCheck={false}
            className="[field-sizing:fixed] h-40 min-h-32 resize-y font-mono sm:h-72"
            value={source}
            placeholder={messages.placeholder}
            disabled={busy !== null}
            onChange={(event) => {
              setSource(event.currentTarget.value)
              setError("")
            }}
          />
        </div>

        <fieldset
          disabled={busy !== null}
          className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_0.9fr_1.4fr]"
        >
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {messages.width}
            <Input
              type="number"
              inputMode="decimal"
              step="any"
              className="h-9"
              value={width}
              onChange={(event) =>
                changeMedia({ width: event.currentTarget.value })
              }
            />
          </label>
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {messages.height}
            <Input
              type="number"
              inputMode="decimal"
              step="any"
              className="h-9"
              value={height}
              onChange={(event) =>
                changeMedia({ height: event.currentTarget.value })
              }
            />
          </label>
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {messages.units}
            <select
              className={selectStyle}
              value={unit}
              onChange={(event) =>
                changeUnit(event.currentTarget.value as Unit)
              }
            >
              <option value="in">{messages.inches}</option>
              <option value="mm">{messages.millimeters}</option>
            </select>
          </label>
          <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
            {messages.resolution}
            <select
              dir="ltr"
              className={selectStyle}
              value={dpi}
              onChange={(event) =>
                changeMedia({ dpi: Number(event.currentTarget.value) as Dpi })
              }
            >
              {Object.keys(printerDensities).map((value) => (
                <option key={value} value={value}>
                  {value} DPI
                </option>
              ))}
            </select>
          </label>
        </fieldset>
        <Button
          type="submit"
          disabled={busy !== null || !source.trim()}
          className="justify-self-start"
        >
          <Eye data-icon="inline-start" />
          {busy === "preview" ? messages.rendering : messages.preview}
        </Button>
      </form>

      <LabelPreview
        result={current}
        stale={result !== null && current === null}
        page={page}
        setPage={setPage}
        busy={busy}
        error={error}
        onDownload={(result) => void download(result)}
        lang={lang}
        messages={messages}
      />
    </div>
  )
}
