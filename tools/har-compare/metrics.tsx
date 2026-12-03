import { ArrowRight } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Messages } from "./client"

export function formatNumbers(lang: string) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const time = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "millisecond",
    maximumFractionDigits: 3,
  })
  const bytes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "byte",
    maximumFractionDigits: 0,
  })
  const kilobytes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilobyte",
    maximumFractionDigits: 2,
  })
  return {
    number: number.format,
    duration: time.format,
    transfer: (value: number) =>
      Math.abs(value) >= 1000
        ? kilobytes.format(value / 1000)
        : bytes.format(value),
  }
}

export function Metric({
  label,
  before,
  after,
  delta,
  format,
  labels,
}: {
  label: string
  before?: number | null
  after?: number | null
  delta?: number | null
  format: (value: number) => string
  labels: Pick<Messages, "before" | "after">
}) {
  const display = (value: number | null | undefined) =>
    value == null ? "—" : format(value)
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm tabular-nums">
        <span
          dir="ltr"
          className="inline-flex flex-wrap items-center gap-x-1.5"
        >
          <span className="sr-only">{labels.before}</span>
          <bdi>{display(before)}</bdi>
          <ArrowRight
            aria-hidden="true"
            className="size-3 shrink-0 text-muted-foreground"
          />
          <span className="sr-only">{labels.after}</span>
          <bdi>{display(after)}</bdi>
        </span>
        {delta != null && delta !== 0 && (
          <bdi
            className={cn(
              "block text-xs font-medium",
              delta > 0 ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {delta > 0 ? "+" : ""}
            {format(delta)}
          </bdi>
        )}
      </dd>
    </div>
  )
}
