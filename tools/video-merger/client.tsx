import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Film, LoaderCircle, Merge } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import { Playlist } from "./playlist"
import type { Clip } from "./playlist"
import type { MergeResult } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Selection = {
  clips: Clip[]
  result?:
    | MergeResult
    | { status: "working"; current: number }
    | { status: "failed" }
}

export default function VideoMerger({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const active = useRef<AbortController>(null)
  const nextId = useRef(0)
  const [selection, setSelection] = useState<Selection>({ clips: [] })
  useEffect(() => () => active.current?.abort(), [])

  function updateClips(change: (clips: Clip[]) => Clip[]) {
    active.current?.abort()
    active.current = null
    setSelection(({ clips }) => ({ clips: change(clips) }))
  }

  function add(files: File[]) {
    const added = files.map((file) => ({ file, id: nextId.current++ }))
    updateClips((clips) => [...clips, ...added])
  }

  function reorder(from: number, to: number) {
    updateClips((clips) => {
      const next = [...clips]
      const [clip] = next.splice(from, 1)
      if (clip) next.splice(to, 0, clip)
      return next
    })
  }

  async function run(clips: Clip[]) {
    const controller = new AbortController()
    active.current = controller
    const showProgress = (current: number) => {
      if (!controller.signal.aborted)
        setSelection({ clips, result: { status: "working", current } })
    }
    showProgress(0)
    const result = await import("./media")
      .then(({ mergeVideos }) =>
        mergeVideos(
          clips.map(({ file }) => file),
          controller.signal,
          showProgress
        )
      )
      .catch(() => ({ status: "failed" as const }))
    if (!controller.signal.aborted) {
      active.current = null
      setSelection({ clips, result })
    }
  }

  const { clips, result } = selection
  const formatter = new Intl.NumberFormat(language)
  const busy = result?.status === "working"
  const progress =
    busy && result.current
      ? m.progress
          .replace("{current}", formatter.format(result.current))
          .replace("{total}", formatter.format(clips.length))
      : m.working
  const error =
    result?.status === "clipError"
      ? m.clipError.replace("{file}", () => clips[result.index]!.file.name)
      : result?.status === "failed"
        ? m.failed
        : null

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={clips.length > 0 || undefined}
    >
      <FileDropPicker
        name={clips.length ? m.selected : ""}
        accept=".mp4,.m4v,.mov,.webm,.mkv,video/*"
        formats="MP4, MOV, WebM, MKV"
        icon={Film}
        labels={m}
        onFiles={add}
      />
      <span role="status" className="sr-only">
        {busy ? progress : result?.status === "ready" ? m.ready : null}
      </span>
      {clips.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <Playlist
              clips={clips}
              disabled={busy}
              formatter={formatter}
              messages={m}
              onMove={reorder}
              onRemove={(id) =>
                updateClips((current) =>
                  current.filter((clip) => clip.id !== id)
                )
              }
            />
            {clips.length === 1 && (
              <p className="text-sm text-muted-foreground">{m.addAnother}</p>
            )}
            {clips.length > 1 && result?.status !== "ready" && (
              <div className="flex flex-wrap items-center gap-2 border-t pt-4">
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  disabled={busy}
                  onClick={() => void run(clips)}
                >
                  {busy ? (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Merge data-icon="inline-start" aria-hidden="true" />
                  )}
                  {busy ? progress : m.merge}
                </Button>
                {busy && (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11 w-full sm:w-auto"
                    onClick={() => updateClips((current) => current)}
                  >
                    {m.cancel}
                  </Button>
                )}
              </div>
            )}
            {error && (
              <Alert variant="destructive" className="text-start">
                <AlertDescription className="wrap-anywhere">
                  {error}
                </AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      {result?.status === "ready" && (
        <Output
          blob={result.blob}
          sourceName={clips[0]!.file.name}
          messages={m}
        />
      )}
    </div>
  )
}

function Output({
  blob,
  sourceName,
  messages: m,
}: {
  blob: Blob
  sourceName: string
  messages: Messages
}) {
  const url = useObjectUrl(blob)
  const name = `${sourceName.replace(/\.[^.]+$/, "") || "video"}-merged.mp4`
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-medium">{m.ready}</p>
          {url && (
            <Button asChild className="min-h-11 w-full sm:w-auto">
              <a href={url} download={name}>
                <Download data-icon="inline-start" aria-hidden="true" />{" "}
                {m.download}
              </a>
            </Button>
          )}
        </div>
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview plays user-supplied video. */}
        <video
          controls
          playsInline
          preload="metadata"
          aria-label={m.preview}
          src={url ?? undefined}
          className="max-h-[28rem] w-full rounded-md bg-black"
        />
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
