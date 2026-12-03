import { useEffect, useRef, useState } from "react"
import { defaultLanguage } from "@workspace/ocr-models/languages"
import { serializeSrt } from "@workspace/subtitles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OcrLanguagePicker } from "@workspace/ui/components/tool/ocr-language-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Captions,
  Download,
  LoaderCircle,
  ScanText,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { Review } from "./review"
import type { SubtitleTrack } from "./pgs"
import type messages from "./messages/en.json"

type Failure = "openError" | "noCues" | "ocrError"

export default function SupToSrt({
  messages: m,
  lang,
}: {
  messages: typeof messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [language, setLanguage] = useState(() => defaultLanguage(lang))
  const [ready, setReady] = useState<SubtitleTrack | null>(null)
  const [error, setError] = useState<Failure | null>(null)
  const [texts, setTexts] = useState<Record<number, string>>({})
  const [reading, setReading] = useState(false)
  const [recognizing, setRecognizing] = useState<"loading" | number | null>(
    null
  )
  const request = useRef<AbortController | null>(null)
  const source = useRef<SubtitleTrack | null>(null)

  useEffect(
    () => () => {
      request.current?.abort()
      source.current?.dispose()
    },
    []
  )

  async function open(file: File) {
    request.current?.abort()
    source.current?.dispose()
    source.current = null
    const current = new AbortController()
    request.current = current
    setName(file.name)
    setReady(null)
    setError(null)
    setTexts({})
    setRecognizing(null)
    setReading(true)
    try {
      const { openPgs } = await import("./pgs")
      const parsed = await openPgs(file)
      if (current.signal.aborted || !parsed.cues.length) {
        parsed.dispose()
        if (!current.signal.aborted) setError("noCues")
      } else {
        source.current = parsed
        setReady(parsed)
      }
    } catch {
      if (!current.signal.aborted) setError("openError")
    } finally {
      if (!current.signal.aborted) setReading(false)
    }
  }

  const cues = ready?.cues ?? []
  const written = cues.filter((_, i) => texts[i]?.trim()).length
  const exportable = cues.flatMap((cue, i) => {
    const text = texts[i]?.trim()
    return text && cue.end !== null
      ? [{ start: cue.start, end: cue.end, text }]
      : []
  })
  const busy = recognizing !== null

  function edit(index: number, text: string) {
    setTexts((current) => ({ ...current, [index]: text }))
  }

  async function start() {
    if (!ready || busy) return
    const pending = cues.flatMap((cue, position) =>
      texts[position]?.trim() ? [] : [{ cue, position }]
    )
    const current = new AbortController()
    request.current = current
    setError(null)
    setRecognizing("loading")
    try {
      const { recognize } = await import("./recognize")
      await recognize(
        ready,
        pending,
        language,
        current.signal,
        setRecognizing,
        ({ position, text }) => edit(position, text)
      )
    } catch {
      if (!current.signal.aborted) setError("ocrError")
    } finally {
      if (!current.signal.aborted) setRecognizing(null)
    }
  }

  function cancel() {
    request.current?.abort()
    setRecognizing(null)
  }

  const number = new Intl.NumberFormat(lang)
  const summary = m.summary
    .replace("{written}", number.format(written))
    .replace("{total}", number.format(cues.length))
  const status = reading
    ? m.opening
    : recognizing === "loading"
      ? m.loading
      : recognizing !== null
        ? m.progress
            .replace("{current}", number.format(recognizing + 1))
            .replace("{total}", number.format(cues.length))
        : null

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(name) || undefined}
    >
      <FileDropPicker
        name={name}
        compactName
        accept=".sup,.pgs"
        formats="SUP · PGS"
        labels={m}
        icon={Captions}
        onFile={(file) => void open(file)}
      />
      {ready && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-end gap-2">
              <OcrLanguagePicker
                lang={lang}
                language={language}
                onChange={setLanguage}
                disabled={busy}
                messages={m}
              />
              <Button
                type="button"
                className="min-h-10"
                variant={exportable.length ? "outline" : "default"}
                disabled={busy || written === cues.length}
                onClick={() => void start()}
              >
                <ScanText aria-hidden="true" />
                {m.recognize}
              </Button>
              <Button
                type="button"
                className="min-h-10"
                variant={exportable.length ? "default" : "outline"}
                disabled={busy || !exportable.length}
                onClick={() =>
                  downloadBlob(
                    new Blob([serializeSrt(exportable)], {
                      type: "application/x-subrip;charset=utf-8",
                    }),
                    name.replace(/\.(sup|pgs)$/i, "") + ".srt"
                  )
                }
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{summary}</p>
            {written > 0 && exportable.length < cues.length && (
              <p className="text-sm text-muted-foreground">{m.remaining}</p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      <div className={status ? "flex flex-wrap items-center gap-2" : "sr-only"}>
        <p className="flex items-center gap-2 text-sm" role="status">
          {status && (
            <LoaderCircle
              aria-hidden="true"
              className="size-4 shrink-0 motion-safe:animate-spin"
            />
          )}
          {status}
        </p>
        {busy && (
          <Button type="button" size="sm" variant="outline" onClick={cancel}>
            {m.cancel}
          </Button>
        )}
      </div>
      {error && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m[error]}</AlertDescription>
        </Alert>
      )}
      {ready && (
        <Review
          key={name}
          track={ready}
          texts={texts}
          busy={busy}
          onText={edit}
          lang={lang}
          m={m}
        />
      )}
    </div>
  )
}
