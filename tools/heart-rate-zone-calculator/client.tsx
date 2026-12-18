import { useState, useId, useRef, useEffect } from "react"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  blank,
  sample,
  type Source,
  type Method,
} from "./core/pulse"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function HeartRateZoneCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState<Source>("estimate")
  const [method, setMethod] = useState<Method>("percent")
  const [values, setValues] = useState(blank)
  const [editing, setEditing] = useState<keyof typeof blank>()
  const first = useRef<HTMLInputElement>(null)
  const primary = source === "estimate" ? "age" : "max"
  const empty = !values[primary] && (method === "percent" || !values.rest)
  const { errors, max, zones } = calculate(values, source, method, editing)
  const number = (n: number) => n.toLocaleString(lang)
  const rows = zones?.map(({ percent, low, high }, i) => ({
    label: m.zone.replace("{n}", number(i + 1)),
    band: number(percent) + "–" + number(percent + 10) + "%",
    rate:
      low > high
        ? null
        : low === high
          ? number(low)
          : number(low) + "–" + number(high),
  }))
  const copy = rows
    ? [
        m[method],
        ...rows.map(
          ({ label, band, rate }) =>
            label +
            " · \u2066" +
            band +
            "\u2069 · " +
            (rate ? "\u2066" + rate + " bpm\u2069" : m.none)
        ),
        m.note,
      ].join("\n")
    : ""
  function choice<T extends Source | Method>(
    title: "source" | "method",
    options: T[],
    selected: T,
    select: (value: T) => void
  ) {
    return (
      <fieldset className="grid min-w-0 gap-2">
        <legend className="mb-2 text-sm font-medium">{m[title]}</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-1 rounded-xl border bg-muted/50 p-1">
          {options.map((k) => (
            <label
              key={k}
              className="grid min-h-11 cursor-pointer place-items-center rounded-lg px-2 py-1 text-center text-sm font-medium has-checked:bg-background has-checked:shadow-sm has-focus-visible:outline-2"
            >
              <input
                className="sr-only"
                type="radio"
                name={id + title}
                checked={k === selected}
                onChange={() => select(k)}
              />
              {m[k]}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  function field(k: keyof typeof blank) {
    const err = errors[k]
    return (
      <div key={k} className="grid gap-2">
        <Label className="leading-snug" htmlFor={id + k}>
          {m[k]}
        </Label>
        <Input
          ref={k === "rest" ? undefined : first}
          id={id + k}
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          className="h-11 md:text-base"
          value={values[k]}
          onFocus={() => setEditing(k)}
          onBlur={() => setEditing(undefined)}
          onChange={(e) => setValues({ ...values, [k]: e.target.value })}
          aria-invalid={!!err}
          aria-describedby={err ? id + k + "error" : undefined}
        />
        {err && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + k + "error"}
          >
            {m[err]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4"
      >
        {choice<Source>("source", ["estimate", "known"], source, setSource)}
        {field(primary)}
        {source === "estimate" && (
          <div className="flex flex-wrap justify-between gap-2 text-sm text-muted-foreground">
            <span>
              {m.estimated} (<bdi dir="ltr">{m.formula}</bdi>)
            </span>
            <bdi dir="ltr" className="font-semibold text-foreground">
              {max ? number(max) + " bpm" : "—"}
            </bdi>
          </div>
        )}
        {choice<Method>("method", ["percent", "reserve"], method, setMethod)}
        {method === "reserve" && field("rest")}
        <Button
          className="h-auto min-h-10 justify-self-start whitespace-normal"
          variant="outline"
          onClick={() => {
            setValues(
              empty
                ? {
                    ...values,
                    [primary]: sample[primary],
                    rest: method === "reserve" ? sample.rest : values.rest,
                  }
                : blank
            )
            first.current!.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.zones}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 whitespace-normal"
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {rows ? (
            <div className="grid gap-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {m[method]}
              </h3>
              <dl className="divide-y">
                {rows.map(({ label, rate, band }) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 tabular-nums"
                  >
                    <dt className="flex flex-wrap items-center gap-2 text-sm font-medium">
                      {label}
                      <bdi
                        dir="ltr"
                        className="rounded bg-muted px-2 py-1 text-xs"
                      >
                        {band}
                      </bdi>
                    </dt>
                    <dd className="font-semibold">
                      {rate ? <bdi dir="ltr">{rate} bpm</bdi> : m.none}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
