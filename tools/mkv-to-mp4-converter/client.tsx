import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ArrowLeftRight,
  Download,
  Film,
  LoaderCircle,
} from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { TrackList } from "./tracks"
import type { TrackPlan } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function MkvToMp4Converter({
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
        <Converter
          key={source.id}
          file={source.file}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Converter({
  file,
  language,
  messages: m,
}: {
  file: File
  language: string
  messages: Messages
}) {
  const [plan, setPlan] = useState<TrackPlan | "error">()
  const [result, setResult] = useState<Result>()
  const active = useRef<AbortController>(null)
  const resultURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const working = result?.status === "working"

  useEffect(() => {
    const controller = new AbortController()
    async function inspect() {
      try {
        const { readTrackPlan } = await import("./media")
        const next = await readTrackPlan(file, controller.signal)
        if (!controller.signal.aborted) setPlan(next)
      } catch {
        if (!controller.signal.aborted) setPlan("error")
      }
    }
    void inspect()
    return () => {
      controller.abort()
      active.current?.abort()
    }
  }, [file])

  async function run() {
    if (!plan || plan === "error" || !plan.included.length || active.current)
      return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { remuxMkv } = await import("./media")
      const blob = await remuxMkv(file, plan, controller.signal)
      if (!controller.signal.aborted) setResult({ status: "ready", blob })
    } catch {
      if (!controller.signal.aborted) setResult({ status: "error" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function cancel() {
    active.current?.abort()
    active.current = null
    setResult(undefined)
  }

  const tracks = plan && plan !== "error" ? plan : undefined
  const videoOnly =
    tracks?.excluded.some(({ kind }) => kind === "audio") &&
    !tracks.included.some(({ kind }) => kind === "audio")

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        {!plan && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.loading}
          </p>
        )}
        {plan === "error" && (
          <Alert variant="destructive">
            <AlertDescription>{m.sourceError}</AlertDescription>
          </Alert>
        )}
        {tracks && (
          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="grid min-w-0 gap-3 lg:col-start-2 lg:row-start-1">
              {tracks.included.length === 0 ? (
                <Alert variant="destructive">
                  <AlertDescription>{m.unsupported}</AlertDescription>
                </Alert>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">
                    {videoOnly ? m.silentNote : m.copyNote}
                  </p>
                  {!videoOnly && tracks.excluded.length > 0 && (
                    <p className="text-sm text-muted-foreground">
                      {tracks.excluded.some(({ kind }) => kind === "subtitle")
                        ? m.subtitlesNote
                        : m.excludedNote}
                    </p>
                  )}
                  {resultURL ? (
                    <>
                      <p role="status" className="sr-only">
                        {m.ready}
                      </p>
                      <Button
                        asChild
                        className="min-h-11 w-full whitespace-normal"
                      >
                        <a
                          href={resultURL}
                          download={`${file.name.replace(/\.[^.]+$/, "") || "video"}.mp4`}
                        >
                          <Download
                            data-icon="inline-start"
                            aria-hidden="true"
                          />
                          {m.download}
                        </a>
                      </Button>
                    </>
                  ) : (
                    <Button
                      type="button"
                      className="min-h-11 w-full whitespace-normal"
                      onClick={() => void run()}
                      disabled={working || result?.status === "ready"}
                    >
                      {working ? (
                        <LoaderCircle
                          data-icon="inline-start"
                          className="motion-safe:animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowLeftRight
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                      )}
                      {working
                        ? m.working
                        : videoOnly
                          ? m.exportVideoOnly
                          : m.export}
                    </Button>
                  )}
                  {working && (
                    <>
                      <p role="status" className="sr-only">
                        {m.working}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="min-h-11 w-full"
                        onClick={cancel}
                      >
                        {m.cancel}
                      </Button>
                    </>
                  )}
                  {result?.status === "error" && (
                    <Alert variant="destructive">
                      <AlertDescription>{m.failed}</AlertDescription>
                    </Alert>
                  )}
                </>
              )}
            </div>
            <div className="grid min-w-0 gap-4">
              {tracks.included.length > 0 && (
                <TrackList
                  title={m.included}
                  tracks={tracks.included}
                  language={language}
                  messages={m}
                />
              )}
              {tracks.excluded.length > 0 && (
                <TrackList
                  title={m.excluded}
                  tracks={tracks.excluded}
                  language={language}
                  messages={m}
                />
              )}
            </div>
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
