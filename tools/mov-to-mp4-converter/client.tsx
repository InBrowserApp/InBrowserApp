import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowRight, Download, Film, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { convertMov } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Output = Awaited<ReturnType<typeof convertMov>>
type Selection = { file: File; result?: "working" | "error" | Output }

export default function MovToMp4Converter({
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
    setSelection({ file, result: "working" })
    const result = await import("./media")
      .then(({ convertMov }) => convertMov(file, controller.signal))
      .catch(() => "error" as const)
    if (!controller.signal.aborted) {
      active.current = null
      setSelection({ file, result })
    }
  }

  const busy = selection?.result === "working"
  const output = typeof selection?.result === "object" ? selection.result : null

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <FileDropPicker
        name={selection?.file.name ?? ""}
        compactName
        accept=".mov,.qt,video/quicktime"
        formats="MOV"
        icon={Film}
        labels={m}
        onFile={open}
      />
      <span role="status" className="sr-only">
        {busy ? m.converting : output ? m.ready : null}
      </span>
      {selection && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            {output ? (
              <Result
                output={output}
                sourceName={selection.file.name}
                messages={m}
              />
            ) : (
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
                    <ArrowRight
                      data-icon="inline-start"
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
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
            {selection.result === "error" && (
              <Alert variant="destructive">
                <AlertDescription>{m.failed}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}

function Result({
  output,
  sourceName,
  messages: m,
}: {
  output: Output
  sourceName: string
  messages: Messages
}) {
  const url = useObjectUrl(output.blob)
  const [previewFailed, setPreviewFailed] = useState(false)
  const filename = `${sourceName.replace(/\.[^.]+$/, "") || "video"}.mp4`

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-medium">{m.ready}</p>
          {output.videoCopied && (
            <p className="text-sm text-muted-foreground">{m.videoCopied}</p>
          )}
        </div>
        {url && (
          <Button asChild className="min-h-11 w-full sm:w-auto">
            <a href={url} download={filename}>
              <Download data-icon="inline-start" aria-hidden="true" />{" "}
              {m.download}
            </a>
          </Button>
        )}
      </div>
      {previewFailed ? (
        <p role="status" className="text-sm text-muted-foreground">
          {m.previewUnavailable}
        </p>
      ) : (
        // oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview plays user-supplied video.
        <video
          controls
          playsInline
          preload="metadata"
          aria-label={m.preview}
          src={url ?? undefined}
          className="max-h-[28rem] w-full rounded-md bg-black"
          onError={() => setPreviewFailed(true)}
        />
      )}
    </>
  )
}
