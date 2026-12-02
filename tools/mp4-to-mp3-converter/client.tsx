import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { AudioLines, Download, Film, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { AudioResult } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Selection = {
  file: File
  result?: AudioResult | { status: "working" | "failed" }
}

export default function Mp4ToMp3Converter({
  messages: m,
}: {
  messages: Messages
}) {
  const active = useRef<AbortController>(null)
  const [selection, setSelection] = useState<Selection>()
  useEffect(() => () => active.current?.abort(), [])

  function open(file: File) {
    active.current?.abort()
    setSelection({ file })
  }

  async function run(file: File) {
    const controller = new AbortController()
    active.current = controller
    setSelection({ file, result: { status: "working" } })
    const result = await import("./media")
      .then(({ convertMp4ToMp3 }) => convertMp4ToMp3(file, controller.signal))
      .catch(() => ({ status: "failed" as const }))
    if (!controller.signal.aborted) {
      active.current = null
      setSelection({ file, result })
    }
  }

  const status = selection?.result?.status
  const busy = status === "working"
  const error = status === "noAudio" || status === "failed" ? m[status] : null

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <FileDropPicker
        name={selection?.file.name ?? ""}
        compactName
        accept=".mp4,.m4v,video/mp4,video/x-m4v"
        formats="MP4 · M4V"
        icon={Film}
        labels={m}
        onFile={open}
      />
      <span role="status" className="sr-only">
        {busy ? m.converting : status === "ready" ? m.ready : null}
      </span>
      {selection && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            {selection.result?.status === "ready" && (
              <AudioOutput
                blob={selection.result.blob}
                sourceName={selection.file.name}
                messages={m}
              />
            )}
            {status !== "ready" && status !== "noAudio" && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  disabled={busy}
                  onClick={() => void run(selection.file)}
                >
                  {busy ? (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <AudioLines data-icon="inline-start" aria-hidden="true" />
                  )}
                  {busy ? m.converting : m.convert}
                </Button>
                {busy && (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11 w-full sm:w-auto"
                    onClick={() => open(selection.file)}
                  >
                    {m.cancel}
                  </Button>
                )}
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}

function AudioOutput({
  blob,
  sourceName,
  messages: m,
}: {
  blob: Blob
  sourceName: string
  messages: Messages
}) {
  const url = useObjectUrl(blob)
  const filename = `${sourceName.replace(/\.[^.]+$/, "") || "audio"}.mp3`

  return (
    <>
      <p className="font-medium">{m.ready}</p>
      <div className="flex flex-wrap items-center gap-3">
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview plays user-supplied audio. */}
        <audio
          className="h-12 min-w-0 grow basis-60"
          controls
          preload="metadata"
          aria-label={m.preview}
          src={url ?? undefined}
        />
        {url && (
          <Button asChild className="min-h-11 w-full sm:w-auto">
            <a href={url} download={filename}>
              <Download data-icon="inline-start" aria-hidden="true" />{" "}
              {m.download}
            </a>
          </Button>
        )}
      </div>
    </>
  )
}
