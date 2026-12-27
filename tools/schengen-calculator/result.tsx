import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { TriangleAlert } from "@workspace/ui/icons"
import type { calculate } from "./stays"
import type english from "./messages/en.json"

export type Messages = typeof english

export function Estimate({
  result: r,
  lang,
  messages: m,
}: {
  result: NonNullable<ReturnType<typeof calculate>["result"]>
  lang: string
  messages: Messages
}) {
  const date = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    calendar: "gregory",
    dateStyle: "medium",
  }).format
  const number = new Intl.NumberFormat(lang).format
  const rows = [
    [m.maximum, number(r.maximum)],
    ...(r.last ? [[m.last, date(r.last)]] : []),
    [m.used, number(r.used)],
    ...(r.duration ? [[m.duration, number(r.duration)]] : []),
    ...(r.firstOver ? [[m.firstOver, date(r.firstOver)]] : []),
  ]
  const status = r.exit ? (r.over ? m.over : m.fits) : ""
  const range = r.alternative
    ? date(r.alternative.start) + " – " + date(r.alternative.end)
    : ""
  const copy = [
    m.start + " · " + date(r.entry),
    r.exit && m.end + " · " + date(r.exit),
    r.pastWarning && m.pastWarning,
    status,
    ...rows.map((row) => row.join(" · ")),
    range && m.later + " · " + range,
    range && m.instead,
    r.duration && r.duration > 90 && m.long,
    m.notice,
  ]
    .filter(Boolean)
    .join("\n")
  return (
    <>
      <div role="status" className="grid gap-3">
        {r.pastWarning && (
          <p className="text-sm font-medium text-destructive">
            {m.pastWarning}
          </p>
        )}
        {status && (
          <p
            className={
              r.over
                ? "flex items-center gap-2 font-medium text-destructive"
                : "font-medium text-teal-700 dark:text-teal-400"
            }
          >
            {r.over && <TriangleAlert className="size-5 shrink-0" />}
            {status}
          </p>
        )}
        <dl className="grid gap-3 tabular-nums">
          {rows.map(([label, value], i) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b pb-3"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd
                className={i === 0 ? "text-3xl font-semibold" : "font-semibold"}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {range && (
          <div className="grid gap-1">
            <p className="text-sm font-medium">{m.later}</p>
            <p className="text-lg font-semibold">{range}</p>
            <p className="text-sm text-muted-foreground">{m.instead}</p>
          </div>
        )}
        {r.duration && r.duration > 90 && <p className="text-sm">{m.long}</p>}
      </div>
      <ToolCopyButton
        key={copy}
        value={copy}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
        variant="default"
        className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
      />
    </>
  )
}
