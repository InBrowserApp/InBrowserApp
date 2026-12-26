/// <reference lib="es2023.intl" />
import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, convertArea, example, type Unit } from "./core/capacity"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const field = "grid min-w-0 gap-1.5 text-sm font-medium"
const entry = "h-11 min-w-0 tabular-nums md:text-base"
const hint = "text-sm font-normal text-muted-foreground"

export default function AirConditionerBtuCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(example)
  const [unit, setUnit] = useState<Unit>(example.unit)
  const { areaError, peopleError, result } = calculate(input, lang)
  const empty = !input.area.trim() && !input.people.trim()
  const area = unit === input.unit ? input.area : convertArea(input, lang)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const signed = new Intl.NumberFormat(lang, { signDisplay: "exceptZero" })
  const rows: [string, string][] = []
  let capacity = "",
    kw = ""
  if (result) {
    capacity = format.format(result.total.toFixed() as `${number}`) + " BTU/h"
    kw = format.format(result.kw.toFixed() as `${number}`) + " kW"
    rows.push(
      [m.base, format.format(result.base)],
      [m.sun + " · " + m[input.sun], signed.format(result.sun)],
      [m.extra, signed.format(result.extra.toFixed() as `${number}`)],
      [m.cooking, signed.format(result.cooking)]
    )
  }
  const copy = result
    ? [
        [m.area, area + " " + unit],
        [m.people, input.people],
        ...rows.map(([label, n]) => [label, n + " BTU/h"]),
        [m.capacity, capacity + " ≈ " + kw],
      ]
        .map(
          ([label, value]) =>
            label +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.room}</h2>
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              set(
                empty
                  ? example
                  : { ...example, area: "", unit, people: "", sun: "normal" }
              )
              if (empty) setUnit(example.unit)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className={field}>
          <label htmlFor={id + "area"}>{m.area}</label>
          <div className="flex gap-2" dir="ltr">
            <Input
              ref={first}
              id={id + "area"}
              className={entry}
              inputMode="decimal"
              autoComplete="off"
              value={area}
              onChange={(e) =>
                set({
                  ...input,
                  area: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  unit,
                })
              }
              aria-invalid={areaError}
              aria-describedby={id + "range"}
            />
            <select
              className="h-11 w-20 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => {
                const unit = e.target.value as Unit
                if (areaError) set({ ...input, unit })
                setUnit(unit)
              }}
            >
              <option>m²</option>
              <option>ft²</option>
            </select>
          </div>
          <p
            id={id + "range"}
            className={areaError ? "font-normal text-destructive" : hint}
            role={areaError ? "alert" : undefined}
          >
            {areaError && m.range + " "}
            <bdi dir="ltr">
              {(unit === "ft²" ? [100, 2500] : [9.290304, 232.2576])
                .map((n) =>
                  n.toLocaleString(lang, { maximumFractionDigits: 6 })
                )
                .join(" – ")}{" "}
              {unit}
            </bdi>
          </p>
        </div>
        <div className={field}>
          <label htmlFor={id + "people"}>{m.people}</label>
          <Input
            id={id + "people"}
            className={entry}
            inputMode="numeric"
            dir="ltr"
            autoComplete="off"
            value={input.people}
            onChange={(e) =>
              set({
                ...input,
                people: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={peopleError}
            aria-describedby={peopleError ? id + "integer" : undefined}
          />
          {peopleError && (
            <p
              id={id + "integer"}
              role="alert"
              className="font-normal text-destructive"
            >
              {m.integer}
            </p>
          )}
        </div>
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">{m.sun}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["shade", "normal", "sunny"] as const).map((sun) => (
              <Button
                key={sun}
                variant={input.sun === sun ? "default" : "outline"}
                className={button + " flex-auto"}
                aria-pressed={input.sun === sun}
                onClick={() => set({ ...input, sun })}
              >
                {m[sun]}
              </Button>
            ))}
          </div>
        </fieldset>
        <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 shrink-0 accent-primary"
            checked={input.kitchen}
            onChange={(e) => set({ ...input, kitchen: e.target.checked })}
          />
          {m.kitchen}
        </label>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.capacity}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !result}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output
              dir="ltr"
              aria-label={m.capacity}
              className="grid gap-1 rounded-lg bg-muted p-5 text-center tabular-nums"
            >
              <strong className="text-2xl font-semibold sm:text-3xl">
                {capacity}
              </strong>
              <span className="text-lg">≈ {kw}</span>
            </output>
            <dl className="grid divide-y">
              {rows.map(([label, n]) => (
                <div className={bar + " py-3"} key={label}>
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{n} BTU/h</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        )}
        <p className={hint}>{m.note}</p>
      </section>
    </div>
  )
}
