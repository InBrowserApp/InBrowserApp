import { useEffect, useRef, useState } from "react"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./types"

function timestamp(seconds: number) {
  const whole = Math.round(seconds)
  const hours = Math.floor(whole / 3600)
  const minutes = Math.floor((whole % 3600) / 60)
  const tail = String(whole % 60).padStart(2, "0")
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${tail}`
    : `${minutes}:${tail}`
}

export function Preview({
  file,
  speed,
  preservePitch,
  messages: m,
}: {
  file: File
  speed: number
  preservePitch: boolean
  messages: Messages
}) {
  const url = useObjectUrl(file)
  const audio = useRef<HTMLAudioElement>(null)
  const [duration, setDuration] = useState<number>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const media = audio.current
    return () => media?.pause()
  }, [])

  useEffect(() => {
    const media = audio.current
    if (!media) return
    media.defaultPlaybackRate = speed
    media.playbackRate = speed
    media.preservesPitch = preservePitch
  }, [speed, preservePitch, url])

  return (
    <div className="grid gap-3 border-t bg-muted/20 p-4 sm:p-5">
      <h2 className="text-sm font-medium">{m.preview}</h2>
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audio}
        src={url ?? undefined}
        controls
        controlsList="nodownload noplaybackrate"
        preload="metadata"
        aria-label={m.preview}
        className={cn(
          "h-12 w-full scheme-light dark:scheme-dark",
          failed ? "hidden" : "block"
        )}
        onLoadedMetadata={(event) => {
          const length = event.currentTarget.duration
          if (Number.isFinite(length)) setDuration(length)
        }}
        onError={() => setFailed(true)}
      />
      {failed && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.previewUnavailable}
        </p>
      )}
      {duration !== undefined && !failed && (
        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-xs tabular-nums">
          <div className="flex items-center gap-2">
            <dt className="text-muted-foreground">{m.originalDuration}</dt>
            <dd>
              <bdi>{timestamp(duration)}</bdi>
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="text-muted-foreground">{m.estimatedDuration}</dt>
            <dd>
              <bdi>{timestamp(duration / speed)}</bdi>
            </dd>
          </div>
        </dl>
      )}
    </div>
  )
}
