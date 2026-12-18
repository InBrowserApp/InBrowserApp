import { useState, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { useLocalTime } from "@workspace/ui/lib/use-local-time"
import {
  earliest,
  latest,
  calculate,
  localDate,
  noon,
  adjacent,
} from "./core/luna"
import type english from "./messages/en.json"

export type Messages = typeof english

function Moon({ fraction, waxing }: { fraction: number; waxing: boolean }) {
  // The terminator projects to a half ellipse. Its signed radius sets the lit area.
  const radius = 48 * Math.abs(2 * fraction - 1)
  return (
    <svg
      viewBox="0 0 100 100"
      className="size-36 shrink-0 sm:size-40"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="48" fill="#253046" />
      <path
        d={`M50 2 A48 48 0 0 1 50 98 A${radius} 48 0 0 ${fraction > 0.5 ? 1 : 0} 50 2Z`}
        fill="#f9edcb"
        transform={waxing ? undefined : "translate(100 0) scale(-1 1)"}
      />
      <g fill="#546076" opacity=".18">
        <circle cx="32" cy="32" r="13" />
        <circle cx="47" cy="21" r="6" />
        <circle cx="68" cy="39" r="10" />
        <circle cx="57" cy="46" r="7" />
        <circle cx="75" cy="56" r="5" />
        <circle cx="35" cy="71" r="6" />
        <circle cx="23" cy="62" r="3" />
        <circle cx="60" cy="78" r="4" />
      </g>
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="#9096a1"
        strokeWidth=".6"
      />
    </svg>
  )
}

export default function MoonPhaseCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const now = useLocalTime(false)
  const [selected, setSelected] = useState<string>()
  const id = useId()
  if (!now) return <div className="min-h-96" />
  const date = selected === undefined ? now : noon(selected)
  const value = selected ?? localDate(now)
  const result = date && calculate(date)
  const formatter = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "shortOffset",
  })
  const zone = formatter.resolvedOptions().timeZone
  const events = result?.events.map(({ phase, instant }) => ({
    label: m[phase],
    instant,
    time: formatter.format(instant),
  }))
  const copy = events
    ? [zone, ...events.map((e) => e.label + " · " + e.time)].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id}>{m.date}</Label>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <div className="flex min-w-0 flex-[1_1_17rem] items-center gap-2 sm:max-w-sm">
            <Button
              variant="outline"
              size="icon"
              className="size-11 shrink-0"
              aria-label={m.previous}
              disabled={!date || value === earliest}
              onClick={() => setSelected(adjacent(date!, -1))}
            >
              <ChevronLeft className="rtl:rotate-180" />
            </Button>
            <Input
              type="date"
              id={id}
              dir="ltr"
              min={earliest}
              max={latest}
              value={value}
              onChange={(e) => setSelected(e.target.value)}
              aria-invalid={!date}
              aria-describedby={!date ? id + "error" : undefined}
              className="h-11 min-w-0 flex-1 md:text-base dark:scheme-dark"
            />
            <Button
              variant="outline"
              size="icon"
              className="size-11 shrink-0"
              aria-label={m.next}
              disabled={!date || value === latest}
              onClick={() => setSelected(adjacent(date!, 1))}
            >
              <ChevronRight className="rtl:rotate-180" />
            </Button>
          </div>
          <Button
            variant="outline"
            className="h-auto min-h-11 whitespace-normal"
            onClick={() =>
              setSelected(selected === undefined ? value : undefined)
            }
          >
            {selected === undefined ? m.noon : m.now}
          </Button>
        </div>
      </div>
      {!date || !result || !events ? (
        <p id={id + "error"} role="alert" className="text-destructive">
          {m.invalid}
        </p>
      ) : (
        <>
          <p className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
            {selected === undefined ? m.live : m.noon}
            <bdi>{formatter.format(date)}</bdi>
            <bdi>{zone}</bdi>
          </p>
          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <section
              aria-live="polite"
              className="grid min-w-0 justify-items-center gap-3 rounded-xl border bg-card p-5 text-center"
            >
              <Moon fraction={result.fraction} waxing={result.waxing} />
              <h2 className="text-2xl font-semibold">{m[result.phase]}</h2>
              <div className="flex flex-wrap items-baseline justify-center gap-2">
                {m.lit}{" "}
                <strong className="text-xl tabular-nums">
                  {result.fraction.toLocaleString(lang, {
                    style: "percent",
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                </strong>
              </div>
              <p className="text-sm text-muted-foreground">{m.note}</p>
            </section>
            <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">{m.upcoming}</h2>
                <ToolCopyButton
                  key={copy}
                  value={copy}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                  className="h-auto min-h-10 whitespace-normal"
                />
              </div>
              <dl className="divide-y">
                {events.map(({ instant, label, time }) => (
                  <div
                    key={instant.toISOString()}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-4"
                  >
                    <dt className="font-medium">{label}</dt>
                    <dd>
                      <time
                        dateTime={instant.toISOString()}
                        className="tabular-nums"
                      >
                        {time}
                      </time>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </>
      )}
    </div>
  )
}
