import { useEffect, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { DocumentTextExport } from "@workspace/ui/components/tool/document-text-export"
import { Button } from "@workspace/ui/components/ui/button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@workspace/ui/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Captions } from "@workspace/ui/icons"
import type { Captions as Output, Track, Video } from "./media"
import type en from "./messages/en.json"

export type Messages = typeof en
type Props = { lang: string; messages: Messages }
const formats = { srt: "SRT", vtt: "WebVTT" }

export default function Mp4SubtitleExtractor({ lang, messages: m }: Props) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  const choose = (file: File) =>
    setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={source ? true : undefined}
    >
      <FileDropPicker
        labels={m}
        icon={Captions}
        compactName
        name={source?.file.name ?? ""}
        formats="MP4 · M4V · MOV"
        accept=".mp4,.m4v,.mov,video/mp4,video/quicktime,video/x-m4v"
        onFile={choose}
      />
      {source ? (
        <Extractor
          key={source.id}
          file={source.file}
          lang={lang}
          messages={m}
          onCancel={() => setSource(undefined)}
          onRetry={() => choose(source.file)}
        />
      ) : null}
    </div>
  )
}

function Extractor({
  file,
  lang,
  messages: m,
  onCancel,
  onRetry,
}: Props & { file: File; onCancel: () => void; onRetry: () => void }) {
  const [video, setVideo] = useState<
    Video | "empty" | "unsupported" | "invalid" | "engine"
  >()
  const [selected, setSelected] = useState(0)
  const [format, setFormat] = useState<keyof typeof formats>("srt")
  const [result, setResult] = useState<Output | "failed">()
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function inspect() {
      try {
        const { openVideo } = await import("./media")
        const next = await openVideo(file, signal)
        if (!signal.aborted) setVideo(next)
      } catch {
        if (!signal.aborted) setVideo("engine")
      }
    }
    void inspect()
    return () => controller.abort()
  }, [file])
  useEffect(() => {
    if (!video || typeof video === "string") return
    let active = true
    video.extract(video.tracks[selected]!).then(
      (captions) => {
        if (active) setResult(captions)
      },
      () => {
        if (active) setResult("failed")
      }
    )
    return () => {
      active = false
    }
  }, [video, selected, attempt])

  if (typeof video === "string") {
    const noTrack = video === "empty" || video === "unsupported"
    return (
      <Alert
        className="text-start"
        variant={noTrack ? "default" : "destructive"}
      >
        <Captions aria-hidden="true" />
        <AlertDescription className="flex flex-col items-start gap-2">
          <span>{m[video]}</span>
          {noTrack ? (
            <a
              className="text-foreground underline underline-offset-4"
              href={
                (lang === "en" ? "" : "/" + lang) +
                "/tools/video-subtitle-generator/"
              }
            >
              {m.generate}
            </a>
          ) : (
            <Button variant="outline" onClick={onRetry}>
              {m.retry}
            </Button>
          )}
        </AlertDescription>
      </Alert>
    )
  }
  const languages = new Intl.DisplayNames([lang], { type: "language" })
  function label(track: Track) {
    const language = track.language && languages.of(track.language)
    return [
      m.track.replace("{number}", track.number.toLocaleString(lang)),
      language,
      track.title,
    ]
      .filter(Boolean)
      .join(" · ")
  }
  const track = video?.tracks[selected]
  const base = file.name.replace(/\.[^.]+$/, "") || "video"
  const suffix =
    video && track && video.tracks.length > 1
      ? "-" + (track.language ? track.language + "-" : "") + track.number
      : ""
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border">
      {video && track ? (
        <div className="space-y-2 border-b p-3">
          <div className="flex flex-wrap items-end gap-3">
            <div className="grid min-w-0 flex-1 basis-56 gap-1.5">
              <span className="text-sm font-medium">{m.trackLabel}</span>
              {video.tracks.length > 1 ? (
                <Select
                  value={String(selected)}
                  disabled={!result}
                  onValueChange={(v) => {
                    setResult(undefined)
                    setSelected(Number(v))
                  }}
                >
                  <SelectTrigger
                    className="w-full min-w-0 [&>[data-slot=select-value]]:min-w-0"
                    aria-label={m.trackLabel}
                  >
                    <SelectValue>
                      <bdi className="block truncate">{label(track)}</bdi>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent
                    position="popper"
                    className="w-[var(--radix-select-trigger-width)]"
                  >
                    {video.tracks.map((t, i) => (
                      <SelectItem
                        className="min-h-10 [&>span]:min-w-0"
                        key={t.index}
                        value={String(i)}
                      >
                        <bdi className="wrap-anywhere">{label(t)}</bdi>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="flex min-h-8 items-center gap-2 text-sm">
                  <Captions className="size-4 shrink-0" aria-hidden="true" />
                  <bdi className="wrap-anywhere">{label(track)}</bdi>
                </p>
              )}
            </div>
            <div className="grid gap-1.5">
              <span className="text-sm font-medium">{m.target}</span>
              <ToggleGroup
                type="single"
                aria-label={m.target}
                value={format}
                variant="outline"
                onValueChange={(v) => {
                  if (v === "vtt" || v === "srt") setFormat(v)
                }}
              >
                <ToggleGroupItem value="srt">SRT</ToggleGroupItem>
                <ToggleGroupItem value="vtt">WebVTT</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
          {video.partial ? (
            <p className="text-sm text-muted-foreground">{m.partial}</p>
          ) : null}
        </div>
      ) : null}
      {!result ? (
        <div
          role="status"
          className="flex flex-wrap items-center justify-center gap-2 p-4 text-sm"
        >
          <Spinner aria-hidden="true" />
          {video ? m.working : m.loading}
          <Button variant="outline" onClick={onCancel}>
            {m.cancel}
          </Button>
        </div>
      ) : result === "failed" ? (
        <Alert variant="destructive" className="text-start">
          <AlertDescription className="flex flex-col items-start gap-2">
            <span>{m.failed}</span>
            <Button
              variant="outline"
              onClick={() => {
                setResult(undefined)
                setAttempt((n) => n + 1)
              }}
            >
              {m.retry}
            </Button>
          </AlertDescription>
        </Alert>
      ) : (
        <div className="flex h-[clamp(21rem,48vh,36rem)] flex-col">
          <DocumentTextExport
            key={format}
            filename={base + suffix + "." + format}
            text={result[format]}
            blob={
              new Blob([result[format]], {
                type:
                  format === "vtt"
                    ? "text/vtt;charset=utf-8"
                    : "text/plain;charset=utf-8",
              })
            }
            messages={{
              ...m,
              output:
                m.preview +
                " · " +
                m.count.replace("{count}", result.count.toLocaleString(lang)),
              download: m.download.replace("{format}", formats[format]),
            }}
          />
        </div>
      )}
    </div>
  )
}
