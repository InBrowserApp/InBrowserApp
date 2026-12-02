import type { DescriptiveTag, VideoMetadata } from "./media"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages

export function MetadataSummary({
  metadata,
  language,
  messages: m,
}: {
  metadata: VideoMetadata
  language: string
  messages: Messages
}) {
  const number = new Intl.NumberFormat(language)
  const extras: DescriptiveTag[] = []
  if (metadata.chapters)
    extras.push({ key: m.chapters, value: number.format(metadata.chapters) })
  if (metadata.extraTracks)
    extras.push({
      key: m.extraTracks,
      value: number.format(metadata.extraTracks),
    })
  const visible = [...metadata.tags.slice(0, 5), ...extras]
  const remaining = metadata.tags.slice(5)
  return (
    <div className="grid min-w-0 gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-base font-medium">{m.metadata}</h2>
        <span className="text-xs text-muted-foreground">
          {metadata.format.toUpperCase()}
        </span>
      </div>
      {visible.length ? (
        <TagList tags={visible} messages={m} />
      ) : (
        <p className="text-sm text-muted-foreground">{m.empty}</p>
      )}
      {remaining.length > 0 && (
        <details className="min-w-0">
          <summary className="w-fit cursor-pointer py-2 text-sm text-muted-foreground hover:text-foreground">
            {m.more}
          </summary>
          <TagList tags={remaining} messages={m} />
        </details>
      )}
    </div>
  )
}

function TagList({
  tags,
  messages: m,
}: {
  tags: DescriptiveTag[]
  messages: Messages
}) {
  return (
    <dl className="divide-y text-sm">
      {tags.map(({ key, value, label }) => (
        <div
          key={`${key}\n${value}`}
          className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 py-2"
        >
          <dt className="wrap-anywhere text-muted-foreground">
            {label ? m[label] : <bdi>{key}</bdi>}
          </dt>
          <dd className="min-w-0 wrap-anywhere" title={value}>
            <bdi
              className="line-clamp-3"
              dir={label === "date" || label === "location" ? "ltr" : "auto"}
            >
              {label === "date" ? displayDate(value) : value}
            </bdi>
          </dd>
        </div>
      ))}
    </dl>
  )
}

function displayDate(value: string) {
  return value.replace(
    /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(?:\.0+)?(Z|[+-]\d{2}:\d{2})$/,
    (_, date: string, time: string, zone: string) =>
      `${date} ${time} ${zone === "Z" ? "UTC" : zone}`
  )
}
