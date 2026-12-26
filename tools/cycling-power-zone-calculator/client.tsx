import { useId, useRef, useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Source } from "./core/power"
import type english from "./messages/en.json"
export type Messages = typeof english
const names = [
  "recovery",
  "endurance",
  "tempo",
  "threshold",
  "vo2",
  "anaerobic",
  "sprint",
] as const
const example = { known: "250", test: "260" }
const action = "h-auto min-h-10 whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
export default function CyclingPowerZoneCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>("known")
  const [values, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const test = source === "test"
  const result = calculate(values[source], source, lang)
  const blank = result === undefined
  const invalid = result === null
  const number = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const watts = (n: number) => number(n) + " W"
  const rows =
    result &&
    names.map((name, i) => {
      const range = result.ranges[i]
      const previous = result.ranges[i - 1]
      const band = range
        ? (previous ? ">" + number(previous.percent) + "–" : "≤") +
          number(range.percent) +
          "%"
        : previous
          ? ">" + number(previous.percent) + "%"
          : ""
      const power = range
        ? (range.low === range.high ? "" : number(range.low) + "–") +
          watts(range.high)
        : previous
          ? "≥" + watts(previous.high + 1)
          : m.maximal
      return { name, power, band, zone: "Z" + (i + 1) }
    })
  const isolate = (text: string) =>
    (lang === "ar" || lang === "he") && text ? "\u2066" + text + "\u2069" : text
  const copy =
    result && rows
      ? [
          (test ? m.estimate : "FTP") + " · " + isolate(watts(result.ftp)),
          ...rows.map((r) =>
            [
              r.zone,
              m[r.name],
              isolate(r.band),
              r.band ? isolate(r.power) : r.power,
            ]
              .filter(Boolean)
              .join(" · ")
          ),
        ].join("\n")
      : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 id={id + "source"} className="font-semibold">
            {m.source}
          </h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              set({ ...values, [source]: blank ? example[source] : "" })
              input.current?.focus()
              if (blank) queueMicrotask(() => input.current?.select())
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="radiogroup"
          aria-labelledby={id + "source"}
          className="grid grid-cols-2 gap-1 rounded-xl border bg-muted/50 p-1"
        >
          {(["known", "test"] as const).map((key) => (
            <label
              key={key}
              className="grid min-h-11 cursor-pointer place-items-center rounded-lg px-2 py-1 text-center text-sm font-medium has-checked:bg-background has-checked:shadow-sm has-focus-visible:outline-2"
            >
              <input
                className="sr-only"
                type="radio"
                name={id}
                checked={key === source}
                onChange={() => setSource(key)}
              />
              {m[key]}
            </label>
          ))}
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor={id}>
            {test ? m.average : m.ftp} (W)
          </label>
          <Input
            id={id}
            ref={input}
            inputMode="numeric"
            autoComplete="off"
            dir="ltr"
            className="h-11 md:text-base"
            value={values[source]}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => set({ ...values, [source]: e.target.value })}
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "error" : undefined}
          />
          {invalid && (
            <p
              className="text-sm text-destructive"
              role="alert"
              id={id + "error"}
            >
              {m.invalid}
            </p>
          )}
        </div>
        {test && (
          <div className="grid gap-1">
            <div className={bar}>
              <span className="text-sm font-medium">{m.estimate}</span>
              <output dir="ltr" className="font-semibold">
                {result ? watts(result.ftp) : "—"}
              </output>
            </div>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          </div>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.zones}</h2>
          <ToolCopyButton
            key={copy}
            disabled={!ready || !copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {rows ? (
            <dl className="divide-y">
              {rows.map(({ name, power, band, zone }) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-2 py-3 tabular-nums"
                >
                  <dt className="flex min-w-0 items-center gap-2 text-sm font-medium">
                    <bdi className="shrink-0 rounded bg-muted px-2 py-1 text-xs whitespace-nowrap">
                      {zone}
                    </bdi>
                    <span>
                      {m[name]}
                      {band && (
                        <bdi
                          dir="ltr"
                          className="block text-xs text-muted-foreground sm:ms-2 sm:inline-block"
                        >
                          {band}
                        </bdi>
                      )}
                    </span>
                  </dt>
                  <dd className="max-w-[48%] shrink-0 text-end font-semibold">
                    <bdi>{power}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
