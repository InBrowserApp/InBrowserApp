import { matroskaTrackDetail } from "@workspace/local-media/matroska"
import { AudioLines, Captions, File, Film } from "@workspace/ui/icons"
import type { MatroskaTrack } from "@workspace/local-media/matroska"
import type englishMessages from "./messages/en.json"

const icons = {
  video: Film,
  audio: AudioLines,
  subtitle: Captions,
  other: File,
}
export function TrackList({
  title,
  tracks,
  language,
  messages: m,
}: {
  title: string
  tracks: MatroskaTrack[]
  language: string
  messages: typeof englishMessages
}) {
  const languages = new Intl.DisplayNames([language], {
    type: "language",
    fallback: "none",
  })
  return (
    <section className="grid min-w-0 gap-1">
      <h2 className="font-heading text-base font-medium">{title}</h2>
      <ul className="divide-y">
        {tracks.map((track) => {
          const Icon = icons[track.kind]
          const detail = matroskaTrackDetail(track, languages)
          return (
            <li
              key={track.index}
              className="flex min-w-0 items-start gap-2.5 py-2 text-sm"
            >
              <Icon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0">
                <p>{m[track.kind]}</p>
                {detail && (
                  <p
                    className="line-clamp-2 wrap-anywhere text-muted-foreground"
                    title={detail}
                  >
                    <bdi>{detail}</bdi>
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
