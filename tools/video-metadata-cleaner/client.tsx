import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser, Film, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { MetadataSummary } from "./summary"
import type { VideoMetadata } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function VideoMetadataCleaner({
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
        accept=".mp4,.m4v,.mov,video/mp4,video/quicktime"
        formats="MP4, MOV"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {source && (
        <Cleaner
          key={source.id}
          file={source.file}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Cleaner({
  file,
  language,
  messages: m,
}: {
  file: File
  language: string
  messages: Messages
}) {
  const [metadata, setMetadata] = useState<VideoMetadata | "error">()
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
        const { readMetadata } = await import("./media")
        const next = await readMetadata(file, controller.signal)
        if (!controller.signal.aborted) setMetadata(next)
      } catch {
        if (!controller.signal.aborted) setMetadata("error")
      }
    }
    void inspect()
    return () => {
      controller.abort()
      active.current?.abort()
    }
  }, [file])

  async function clean() {
    if (!metadata || metadata === "error" || active.current) return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { cleanVideo } = await import("./media")
      const blob = await cleanVideo(file, metadata, controller.signal)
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

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        {!metadata && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.loading}
          </p>
        )}
        {metadata === "error" && (
          <Alert variant="destructive" className="text-start">
            <AlertDescription>{m.sourceError}</AlertDescription>
          </Alert>
        )}
        {metadata && metadata !== "error" && (
          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="grid min-w-0 gap-3 lg:col-start-2 lg:row-start-1">
              <p className="text-sm text-muted-foreground">{m.preserved}</p>
              {resultURL ? (
                <>
                  <p role="status" className="sr-only">
                    {m.ready}
                  </p>
                  <Button asChild className="min-h-11 w-full whitespace-normal">
                    <a
                      href={resultURL}
                      download={`${file.name.replace(/\.[^.]+$/, "") || "video"}-cleaned.${metadata.format}`}
                    >
                      <Download data-icon="inline-start" aria-hidden="true" />
                      {m.download}
                    </a>
                  </Button>
                </>
              ) : (
                <Button
                  type="button"
                  className="min-h-11 w-full whitespace-normal"
                  disabled={working || result?.status === "ready"}
                  onClick={() => void clean()}
                >
                  {working ? (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Eraser data-icon="inline-start" aria-hidden="true" />
                  )}
                  {working ? m.cleaning : m.clean}
                </Button>
              )}
              {working && (
                <>
                  <p role="status" className="sr-only">
                    {m.cleaning}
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
                <Alert variant="destructive" className="text-start">
                  <AlertDescription>{m.failed}</AlertDescription>
                </Alert>
              )}
            </div>
            <MetadataSummary
              metadata={metadata}
              language={language}
              messages={m}
            />
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
