import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  AudioLines,
  Download,
  Film,
  LoaderCircle,
  VolumeX,
} from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { AudioEditResult } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Mode = "remove" | "replace"
type Source = { video?: File; replacement?: File; mode: Mode }
type Result = AudioEditResult | { status: "working" | "failed" }
const modes = [
  { value: "remove", Icon: VolumeX },
  { value: "replace", Icon: AudioLines },
] as const

export default function VideoAudioEditor({
  messages: m,
}: {
  messages: Messages
}) {
  const [source, setSource] = useState<Source>({ mode: "remove" })
  const [result, setResult] = useState<Result>()
  const active = useRef<AbortController>(null)
  const outputURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const output = result?.status === "ready" ? outputURL : null
  const { video, replacement, mode } = source
  const working = result?.status === "working"
  const canExport = mode === "remove" || Boolean(replacement)
  const error =
    result?.status === "invalidVideo" ||
    result?.status === "invalidAudio" ||
    result?.status === "failed"
      ? m[result.status]
      : undefined
  useEffect(() => () => active.current?.abort(), [])

  function update(change: Partial<Source>) {
    active.current?.abort()
    active.current = null
    setSource((current) => ({ ...current, ...change }))
    setResult(undefined)
  }

  async function run() {
    if (!video || !canExport || active.current) return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { editAudio } = await import("./media")
      const edited = await editAudio(
        video,
        mode === "replace" ? replacement : undefined,
        controller.signal
      )
      if (!controller.signal.aborted) setResult(edited)
    } catch {
      if (!controller.signal.aborted) setResult({ status: "failed" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(video) || undefined}
    >
      <FileDropPicker
        name={video?.name ?? ""}
        compactName
        accept=".mp4,.m4v,.mov,.webm,.mkv,video/*"
        formats="MP4, MOV, WebM, MKV"
        labels={m}
        icon={Film}
        onFile={(file) => update({ video: file })}
      />
      {video && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <fieldset className="grid min-w-0 gap-2" disabled={working}>
              <legend className="mb-2 text-sm font-medium">{m.sound}</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {modes.map(({ value, Icon }) => (
                  <Button
                    key={value}
                    type="button"
                    variant={mode === value ? "secondary" : "outline"}
                    aria-pressed={mode === value}
                    className="h-auto min-h-11 justify-start whitespace-normal"
                    onClick={() => {
                      if (mode !== value) update({ mode: value })
                    }}
                  >
                    <Icon aria-hidden="true" data-icon="inline-start" />
                    {m[value]}
                  </Button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                {mode === "remove" ? m.removeHint : m.replaceHint}
              </p>
            </fieldset>
            {mode === "replace" && (
              <FileDropPicker
                name={replacement?.name ?? ""}
                compactName
                accept=".mp3,.m4a,.aac,.wav,.flac,.ogg,.oga,.opus,audio/*"
                formats="MP3, M4A, WAV, Ogg"
                labels={{
                  chooseFile: m.chooseAudio,
                  changeFile: m.changeAudio,
                  dropHint: m.dropAudio,
                }}
                icon={AudioLines}
                onFile={(file) => update({ replacement: file })}
              />
            )}
            {canExport && (
              <div className="flex flex-wrap items-center gap-2 border-t pt-4">
                {output ? (
                  <Button asChild className="min-h-11 w-full sm:w-auto">
                    <a href={output} download={outputName(video.name, mode)}>
                      <Download data-icon="inline-start" aria-hidden="true" />
                      {m.download}
                    </a>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="min-h-11 w-full whitespace-normal sm:w-auto"
                    onClick={() => void run()}
                    disabled={working || result?.status === "ready"}
                  >
                    {working && (
                      <LoaderCircle
                        data-icon="inline-start"
                        className="motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    )}
                    {working ? m.working : m.export}
                  </Button>
                )}
                {working && (
                  <>
                    <span role="status" className="sr-only">
                      {m.working}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      className="min-h-11 w-full sm:w-auto"
                      onClick={() => update({})}
                    >
                      {m.cancel}
                    </Button>
                  </>
                )}
              </div>
            )}
            {error && (
              <Alert variant="destructive" className="text-start">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      {output && <ResultPreview key={output} url={output} messages={m} />}
    </div>
  )
}

function outputName(name: string, mode: Mode) {
  const stem = name.replace(/\.[^.]+$/, "") || "video"
  return `${stem}-${mode === "remove" ? "silent" : "new-audio"}.mp4`
}

function ResultPreview({
  url,
  messages: m,
}: {
  url: string
  messages: Messages
}) {
  const [unavailable, setUnavailable] = useState(false)
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <span role="status" className="text-sm font-medium">
          {m.ready}
        </span>
        {unavailable ? (
          <p className="text-sm text-muted-foreground">{m.previewError}</p>
        ) : (
          /* oxlint-disable-next-line jsx-a11y/media-has-caption -- The app previews the user's video. */
          <video
            src={url}
            controls
            playsInline
            preload="metadata"
            aria-label={m.preview}
            className="max-h-[28rem] w-full rounded-lg bg-black"
            onError={() => setUnavailable(true)}
          />
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
