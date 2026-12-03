import { ArrowRight } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./messages"

export function formatNumbers(lang: string) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const time = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "millisecond",
    maximumFractionDigits: 3,
  })
  const timeDelta = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "millisecond",
    maximumSignificantDigits: 4,
    signDisplay: "always",
  })
  function transferFormatter(signDisplay: "auto" | "always") {
    const bytes = new Intl.NumberFormat(lang, {
      style: "unit",
      unit: "byte",
      unitDisplay: "narrow",
      maximumFractionDigits: 0,
      signDisplay,
    })
    const kilobytes = new Intl.NumberFormat(lang, {
      style: "unit",
      unit: "kilobyte",
      maximumFractionDigits: 2,
      signDisplay,
    })
    return (value: number) =>
      Math.abs(value) >= 1000
        ? kilobytes.format(value / 1000)
        : bytes.format(value)
  }
  return {
    number: number.format,
    duration: time.format,
    durationDelta: timeDelta.format,
    transfer: transferFormatter("auto"),
    transferDelta: transferFormatter("always"),
  }
}

export function Metric({
  label,
  before,
  after,
  delta,
  format,
  formatDelta,
  labels,
}: {
  label: string
  before?: number | null
  after?: number | null
  delta?: number | null
  format: (value: number) => string
  formatDelta?: (value: number) => string
  labels: Pick<Messages, "before" | "after">
}) {
  const display = (value: number | null | undefined) =>
    value == null ? "—" : format(value)
  return (
    <div className="min-w-0">
      <dt className="text-xs wrap-anywhere text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm tabular-nums">
        <span
          dir="ltr"
          className="inline-flex max-w-full flex-wrap items-center gap-x-1.5"
        >
          <span className="sr-only">{labels.before}</span>
          <bdi className="min-w-0 wrap-anywhere">{display(before)}</bdi>
          <span className="inline-flex max-w-full min-w-0 items-center gap-x-1.5">
            <ArrowRight
              aria-hidden="true"
              className="size-3 shrink-0 text-muted-foreground"
            />
            <span className="sr-only">{labels.after}</span>
            <bdi className="min-w-0 wrap-anywhere">{display(after)}</bdi>
          </span>
        </span>
        {formatDelta && delta != null && delta !== 0 && (
          <bdi
            className={cn(
              "block text-xs font-medium",
              delta > 0 ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {formatDelta(delta)}
          </bdi>
        )}
      </dd>
    </div>
  )
}
