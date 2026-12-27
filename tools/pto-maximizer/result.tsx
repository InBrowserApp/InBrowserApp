import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { Day, Messages, bestBreaks } from "./planner"

export function Result({
  days,
  result,
  lang,
  m,
  choice,
  select,
}: {
  days: Day[]
  result: ReturnType<typeof bestBreaks>
  lang: string
  m: Messages
  choice: number
  select: (index: number) => void
}) {
  const { length, used, starts } = result
  if (!length)
    return (
      <div role="status" className="text-sm text-muted-foreground">
        {m.empty}
      </div>
    )
  const number = new Intl.NumberFormat(lang).format
  const dates = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    calendar: "gregory",
    dateStyle: "medium",
  })
  const range = (a: number, b: number) =>
    dates.formatRange(days[a]!.date, days[b]!.date)
  const label = (i: number) => range(i, i + length - 1)
  const start = starts[choice]!
  const requests: string[] = []
  for (let i = start; i < start + length; i++) {
    if (!days[i]!.work) continue
    const from = i
    while (i + 1 < start + length && days[i + 1]!.work) i++
    requests.push(range(from, i))
  }
  const totals = [
    [m.days, number(length)],
    [m.used, number(used)],
    [m.free, number(length - used)],
  ] as const
  const text = [
    m.best + " · " + label(start),
    ...totals.map((row) => row.join(" · ")),
    m.request,
    ...(used ? requests : [m.none]),
  ].join("\n")
  return (
    <>
      <div className="grid min-w-0 gap-3" role="status">
        <p className="text-xl font-semibold">{label(start)}</p>
        <dl className="grid gap-2">
          {totals.map(([name, value], i) => (
            <div
              key={name}
              className="flex items-center justify-between gap-3 border-b pb-2"
            >
              <dt className="text-sm text-muted-foreground">{name}</dt>
              <dd className={i ? "font-semibold" : "text-3xl font-semibold"}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-1">
          <h3 className="text-sm text-muted-foreground">{m.request}</h3>
          {used ? (
            <ul className="grid gap-1 font-medium">
              {requests.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ) : (
            <p>{m.none}</p>
          )}
        </div>
      </div>
      {starts.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.options} ({number(starts.length)})
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={choice}
            onChange={(e) => select(Number(e.target.value))}
          >
            {starts.map((s, i) => (
              <option key={s} value={i}>
                {label(s)}
              </option>
            ))}
          </select>
        </label>
      )}
      <ToolCopyButton
        key={text}
        value={text}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
        variant="default"
        className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
      />
    </>
  )
}
