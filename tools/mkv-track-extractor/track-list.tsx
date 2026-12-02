import { useId, useRef } from "react"
import { matroskaTrackDetail } from "@workspace/local-media/matroska"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  AudioLines,
  Captions,
  Download,
  LoaderCircle,
} from "@workspace/ui/icons"
import type { ExtractableTrack } from "./media"
import type englishMessages from "./messages/en.json"

export type ExtractionResult =
  | { index: number; status: "working" | "error" }
  | { index: number; status: "ready"; blob: Blob }

const imageSubtitles = new Set([
  "hdmv_pgs_subtitle",
  "dvd_subtitle",
  "dvb_subtitle",
  "xsub",
])

export function TrackList({
  title,
  headingId,
  tracks,
  language,
  baseName,
  result,
  downloadURL,
  onExtract,
  onCancel,
  messages: m,
}: {
  title: string
  headingId?: string
  tracks: ExtractableTrack[]
  language: string
  baseName: string
  result?: ExtractionResult
  downloadURL: string | null
  onExtract: (track: ExtractableTrack) => void
  onCancel: () => void
  messages: typeof englishMessages
}) {
  const id = useId()
  const lastExtractButton = useRef<HTMLButtonElement>(null)
  const languages = new Intl.DisplayNames([language], {
    type: "language",
    fallback: "none",
  })
  const numbers = new Intl.NumberFormat(language)
  const busy = result?.status === "working"
  return (
    <section className="grid min-w-0 content-start gap-2">
      <h2
        id={headingId}
        tabIndex={headingId ? -1 : undefined}
        className="scroll-mt-4 font-heading text-base font-medium"
      >
        {title}
      </h2>
      <ul className="divide-y">
        {tracks.map((track) => {
          const selected = result?.index === track.index
          const working = selected && busy
          const ready = selected && result.status === "ready"
          const Icon = track.kind === "audio" ? AudioLines : Captions
          const format =
            track.format === "vtt" ? "WebVTT" : track.format?.toUpperCase()
          const label = `${id}-${track.index}`
          const trackNumber = numbers.format(track.index + 1)
          const numberLabel = m.track.replace("{number}", trackNumber)
          const name = track.title || numberLabel
          const detail = matroskaTrackDetail(
            { ...track, title: track.title ? numberLabel : undefined },
            languages
          )
          return (
            <li key={track.index} className="grid min-w-0 gap-2 py-3">
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 basis-32 items-start gap-2.5 text-sm">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  />
                  <div className="min-w-0" id={label}>
                    <p className="line-clamp-2 wrap-anywhere" title={name}>
                      <bdi>{name}</bdi>
                    </p>
                    {detail && (
                      <p
                        className="line-clamp-2 wrap-anywhere text-muted-foreground"
                        title={detail}
                      >
                        <bdi>{detail}</bdi>
                      </p>
                    )}
                  </div>
                </div>
                {format && (
                  <div className="flex min-w-0 flex-wrap justify-end gap-2">
                    {ready && downloadURL ? (
                      <Button
                        asChild
                        className="min-h-11 flex-1 whitespace-normal"
                      >
                        <a
                          href={downloadURL}
                          download={`${baseName}-${track.kind}-${track.index + 1}.${track.format}`}
                          aria-describedby={label}
                        >
                          <Download
                            data-icon="inline-start"
                            aria-hidden="true"
                          />
                          {m.download.replace("{format}", format)}
                        </a>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        className="min-h-11 flex-1 whitespace-normal"
                        aria-describedby={label}
                        disabled={busy || ready}
                        onClick={(event) => {
                          lastExtractButton.current = event.currentTarget
                          onExtract(track)
                        }}
                      >
                        {working && (
                          <LoaderCircle
                            data-icon="inline-start"
                            className="motion-safe:animate-spin"
                            aria-hidden="true"
                          />
                        )}
                        {working
                          ? m.working
                          : m.extract.replace("{format}", format)}
                      </Button>
                    )}
                    {working && (
                      <Button
                        type="button"
                        variant="outline"
                        className="min-h-11"
                        onClick={() => {
                          onCancel()
                          requestAnimationFrame(() =>
                            lastExtractButton.current?.focus()
                          )
                        }}
                      >
                        {m.cancel}
                      </Button>
                    )}
                  </div>
                )}
              </div>
              {!format && (
                <p className="text-sm text-muted-foreground">
                  {track.codec && imageSubtitles.has(track.codec)
                    ? m.imageSubtitle
                    : m.unsupported}
                </p>
              )}
              {selected && result.status === "error" && (
                <Alert variant="destructive">
                  <AlertDescription>{m.failed}</AlertDescription>
                </Alert>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
