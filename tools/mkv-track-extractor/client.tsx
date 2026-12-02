import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { ChevronDown, Film } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { TrackList } from "./track-list"
import type { ExtractableTrack } from "./media"
import type { ExtractionResult } from "./track-list"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages

export default function MkvTrackExtractor({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".mkv,video/x-matroska,application/x-matroska"
        formats="MKV"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {source && (
        <Extractor
          key={source.id}
          file={source.file}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Extractor({
  file,
  language,
  messages: m,
}: {
  file: File
  language: string
  messages: Messages
}) {
  const [tracks, setTracks] = useState<ExtractableTrack[] | "error">()
  const [result, setResult] = useState<ExtractionResult>()
  const active = useRef<AbortController>(null)
  const subtitleHeading = useId()
  const downloadURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const baseName = file.name.replace(/\.[^.]+$/, "") || "video"

  useEffect(() => {
    const controller = new AbortController()
    async function inspect() {
      try {
        const { readTracks } = await import("./media")
        const next = await readTracks(file, controller.signal)
        if (!controller.signal.aborted) setTracks(next)
      } catch {
        if (!controller.signal.aborted) setTracks("error")
      }
    }
    void inspect()
    return () => {
      controller.abort()
      active.current?.abort()
    }
  }, [file])

  async function run(track: ExtractableTrack) {
    if (active.current) return
    const controller = new AbortController()
    active.current = controller
    const index = track.index
    setResult({ index, status: "working" })
    try {
      const { extractTrack } = await import("./media")
      const blob = await extractTrack(file, track, controller.signal)
      if (!controller.signal.aborted)
        setResult({ index, status: "ready", blob })
    } catch {
      if (!controller.signal.aborted) setResult({ index, status: "error" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function cancel() {
    active.current?.abort()
    active.current = null
    setResult(undefined)
  }

  const availableTracks = tracks === "error" ? [] : (tracks ?? [])
  const audio = availableTracks.filter((track) => track.kind === "audio")
  const subtitles = availableTracks.filter((track) => track.kind === "subtitle")
  let status = tracks ? "" : m.loading
  if (result?.status === "working") status = m.working
  if (result?.status === "ready" && downloadURL) status = m.ready

  return (
    <ToolPanelCard>
      <ToolPanelCardContent>
        <p
          role="status"
          className={tracks ? "sr-only" : "text-sm text-muted-foreground"}
        >
          {status}
        </p>
        {tracks === "error" && (
          <Alert variant="destructive">
            <AlertDescription>{m.sourceError}</AlertDescription>
          </Alert>
        )}
        {tracks &&
          tracks !== "error" &&
          (availableTracks.length === 0 ? (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          ) : (
            <>
              {audio.length > 3 && subtitles.length > 0 && (
                <a
                  href={`#${subtitleHeading}`}
                  className="mb-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline lg:hidden"
                >
                  {m.subtitle}
                  <ChevronDown aria-hidden="true" className="size-4" />
                </a>
              )}
              <div className="grid min-w-0 gap-5 lg:grid-cols-[repeat(auto-fit,minmax(22rem,1fr))]">
                {(
                  [
                    ["audio", audio],
                    ["subtitle", subtitles],
                  ] as const
                ).map(
                  ([kind, group]) =>
                    group.length > 0 && (
                      <TrackList
                        key={kind}
                        title={m[kind]}
                        headingId={
                          kind === "subtitle" ? subtitleHeading : undefined
                        }
                        tracks={group}
                        language={language}
                        baseName={baseName}
                        result={result}
                        downloadURL={downloadURL}
                        onExtract={(track) => void run(track)}
                        onCancel={cancel}
                        messages={m}
                      />
                    )
                )}
              </div>
            </>
          ))}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
