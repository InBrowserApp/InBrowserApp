import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"
import { TriangleAlert } from "@workspace/ui/icons"
import type { Messages, schedule } from "./schedule"

export function Timeline({
  lang,
  m,
  groups,
}: {
  lang: string
  m: Messages
  groups: NonNullable<ReturnType<typeof schedule>["groups"]>
}) {
  const clock = new Intl.DateTimeFormat(lang, {
    timeZone: "UTC",
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
  })
  const duration = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "minute",
    unitDisplay: "short",
  })
  const items = Array.from(groups, ([at, steps]) => {
    const time = clock.format(at * 60000)
    const previous = at < 0
    const tasks = steps.map((s) => ({
      label: m[s.action],
      dish: s.dish,
      length: duration.format(s.minutes),
      warning: s.overlap && m[s.overlap],
    }))
    return { at, time, previous, tasks }
  })
  const text = items
    .map(({ time, previous, tasks }) =>
      [
        [previous && m.previous, time].filter(Boolean).join(" "),
        ...(tasks.length
          ? tasks.map((t) =>
              [t.label, t.dish, t.length, t.warning].filter(Boolean).join(" · ")
            )
          : [m.serve]),
      ].join("\n")
    )
    .join("\n\n")
  const list = (
    <ol className="divide-y print:divide-gray-300">
      {items.map(({ at, time, previous, tasks }) => (
        <li
          key={at}
          className="grid break-inside-avoid grid-cols-[4.4rem_minmax(0,1fr)] items-start gap-2 py-3 text-sm sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4"
        >
          <div className="grid gap-1">
            <bdi dir="ltr" className="text-lg font-semibold tabular-nums">
              {time}
            </bdi>
            {previous && (
              <span className="text-xs font-medium text-muted-foreground">
                {m.previous}
              </span>
            )}
          </div>
          <div className="grid gap-3">
            {tasks.length ? (
              tasks.map((task, i) => (
                <div key={i} className="grid gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-semibold">
                      <span className="me-2 hidden size-3 border border-current print:inline-block" />
                      <bdi>{task.dish}</bdi>
                    </span>
                    <span className="text-muted-foreground">{task.length}</span>
                  </div>
                  <span>{task.label}</span>
                  {task.warning && (
                    <span className="flex items-center gap-1 text-sm font-medium text-amber-800 dark:text-amber-300 print:text-black dark:print:text-black">
                      <TriangleAlert className="size-4 shrink-0" />
                      {task.warning}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <strong className="text-base">{m.serve}</strong>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
  return (
    <>
      <div className="flex flex-wrap gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
        <ToolCopyButton
          key={text}
          value={text}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          variant="default"
          size="default"
        />
        <PrintReportButton label={m.print}>
          <div className="wrap-anywhere">
            <h1 className="mb-3 text-xl font-semibold">{m.schedule}</h1>
            {list}
          </div>
        </PrintReportButton>
      </div>
      {list}
    </>
  )
}
