import { AudioLines, Captions, File, Film } from "@workspace/ui/icons"
import type { Track } from "./media"
import type englishMessages from "./messages/en.json"

const icons = {
  video: Film,
  audio: AudioLines,
  subtitle: Captions,
  other: File,
}
const names = new Map([
  ["h264", "H.264"],
  ["hevc", "HEVC"],
  ["eac3", "E-AC-3"],
  ["ac3", "AC-3"],
  ["opus", "Opus"],
  ["vorbis", "Vorbis"],
  ["subrip", "SRT"],
  ["webvtt", "WebVTT"],
  ["hdmv_pgs_subtitle", "PGS"],
  ["dvd_subtitle", "VobSub"],
])

export function TrackList({
  title,
  tracks,
  language,
  messages: m,
}: {
  title: string
  tracks: Track[]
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
          const codec =
            track.codec &&
            (names.get(track.codec) ??
              track.codec.replaceAll("_", " ").toUpperCase())
          const code = track.language === "und" ? undefined : track.language
          const localized =
            code &&
            /^[a-z]{2,3}(?:-[a-z]{4})?(?:-(?:[a-z]{2}|\d{3}))?$/i.test(code)
              ? (languages.of(code) ?? code)
              : code
          const detail = [codec, localized, track.title]
            .filter(Boolean)
            .join(" · ")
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
