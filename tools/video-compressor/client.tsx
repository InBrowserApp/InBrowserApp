import { useEffect, useId, useRef, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Film, LoaderCircle, Minimize2 } from "@workspace/ui/icons"

import type { CompressionResult } from "./media"
import type englishMessages from "./messages/en.json"

const MB = 1_000_000
type Messages = typeof englishMessages
type Selection = {
  file: File
  target: string
  result?:
    | CompressionResult
    | { status: "processing" | "invalidTarget" | "failed" }
}

function formatSize(bytes: number, language: string) {
  const [divisor, unit] =
    bytes >= 10_000
      ? [MB, "megabyte"]
      : bytes >= 1_000
        ? [1_000, "kilobyte"]
        : [1, "byte"]
  return new Intl.NumberFormat(language, {
    style: "unit",
    unit,
    maximumFractionDigits: 2,
  }).format(bytes / divisor)
}

export default function VideoCompressor({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const id = useId()
  const active = useRef<AbortController>(null)
  const [selection, setSelection] = useState<Selection>()
  useEffect(() => () => active.current?.abort(), [])

  function open(file: File) {
    active.current?.abort()
    const suggestion = Math.min(
      25,
      Math.max(0.01, Math.floor(file.size / 20_000) / 100)
    )
    const target = new Intl.NumberFormat(language, {
      maximumFractionDigits: 2,
    }).format(suggestion)
    setSelection({ file, target })
  }

  async function run(source: Selection) {
    const parsed = parseNumber(source.target, language)
    const bytes = parsed.kind === "valid" ? Math.floor(parsed.value * MB) : 0
    if (bytes <= 0 || !Number.isFinite(bytes)) {
      setSelection({ ...source, result: { status: "invalidTarget" } })
      return
    }

    const current = new AbortController()
    active.current = current
    setSelection({ ...source, result: { status: "processing" } })
    const result = await import("./media")
      .then(({ compressVideo }) =>
        compressVideo(source.file, bytes, current.signal)
      )
      .catch(() => ({ status: "failed" as const }))
    if (!current.signal.aborted) {
      active.current = null
      setSelection({ ...source, result })
    }
  }

  const status = selection?.result?.status
  const busy = status === "processing"
  const error = status === "failed" || status === "tooSmall" ? m[status] : null

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <FileDropPicker
        name={selection?.file.name ?? ""}
        compactName
        accept=".mp4,.mov,.webm,.mkv,.avi,.m4v,video/*"
        formats="MP4, MOV, WebM, MKV, AVI"
        icon={Film}
        labels={m}
        onFile={open}
      />
      {selection && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <form
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                if (!busy) void run(selection)
              }}
            >
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-4">
                <div className="grid min-w-0 gap-2">
                  <label htmlFor={id} className="text-sm font-medium">
                    {m.target} ({m.megabytes})
                  </label>
                  <Input
                    id={id}
                    inputMode="decimal"
                    dir="ltr"
                    value={selection.target}
                    disabled={busy}
                    aria-invalid={status === "invalidTarget" || undefined}
                    aria-describedby={`${id}-hint`}
                    className="h-11 w-full max-w-40"
                    onChange={(event) =>
                      setSelection({
                        file: selection.file,
                        target: event.currentTarget.value,
                      })
                    }
                  />
                  <p
                    id={`${id}-hint`}
                    className="text-xs text-muted-foreground"
                  >
                    {m.targetHint}
                  </p>
                  {status === "invalidTarget" && (
                    <p role="alert" className="text-sm text-destructive">
                      {m.invalidTarget}
                    </p>
                  )}
                </div>
                <dl className="grid content-start gap-1 text-sm sm:text-end">
                  <dt className="text-muted-foreground">{m.original}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{formatSize(selection.file.size, language)}</bdi>
                  </dd>
                </dl>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t pt-4">
                <Button
                  type="submit"
                  disabled={busy}
                  className="min-h-11 w-full sm:w-auto"
                >
                  {busy ? (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Minimize2 data-icon="inline-start" aria-hidden="true" />
                  )}
                  {busy ? m.processing : m.compress}
                </Button>
                {busy && (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11 w-full sm:w-auto"
                    onClick={() => {
                      active.current?.abort()
                      active.current = null
                      setSelection({
                        file: selection.file,
                        target: selection.target,
                      })
                    }}
                  >
                    {m.cancel}
                  </Button>
                )}
              </div>
            </form>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      <span role="status" className="sr-only">
        {busy ? m.processing : status === "ready" ? m.ready : null}
      </span>
      {selection?.result?.status === "ready" && (
        <ResultCard
          file={selection.file}
          result={selection.result}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function ResultCard({
  file,
  result,
  language,
  messages: m,
}: {
  file: File
  result: Extract<CompressionResult, { status: "ready" }>
  language: string
  messages: Messages
}) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    const objectUrl = URL.createObjectURL(result.blob)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [result.blob])
  const name = result.unchanged
    ? file.name
    : `${file.name.replace(/\.[^.]+$/, "") || "video"}-compressed.mp4`

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <dl className="grid gap-1 text-sm">
            <dt className="text-muted-foreground">{m.output}</dt>
            <dd className="text-lg font-semibold tabular-nums">
              <bdi>{formatSize(result.blob.size, language)}</bdi>
            </dd>
          </dl>
          {url && (
            <Button asChild className="min-h-11 w-full sm:w-auto">
              <a href={url} download={name}>
                <Download data-icon="inline-start" aria-hidden="true" />{" "}
                {m.download}
              </a>
            </Button>
          )}
        </div>
        {result.unchanged && (
          <p className="text-sm text-muted-foreground">{m.unchanged}</p>
        )}
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview plays user-supplied video. */}
        <video
          controls
          playsInline
          preload="metadata"
          aria-label={m.preview}
          src={url}
          className="max-h-[28rem] w-full rounded-md bg-black"
        />
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
