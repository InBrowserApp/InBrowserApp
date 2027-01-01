/// <reference lib="es2023.intl" />
import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  example,
  foods,
  fields,
  units,
  read,
  calculate,
  type Food,
} from "./core/cost"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid grid-cols-1 min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-10 h-auto max-w-full whitespace-normal"
const control = "h-11 min-w-0 font-mono md:text-base"
const select =
  "h-11 w-[60%] shrink-0 rounded-lg border border-input bg-background px-1 text-sm dark:scheme-dark"
const rows = ["per", "total", "day", "month", "days", "packs", "spend"] as const

export default function PetFoodCostCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [data, set] = useState(blank)
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const daily = read(data.daily, lang)
  const results = {
    a: calculate(data.a, lang, daily.value),
    b: calculate(data.b, lang, daily.value),
  }
  const active = foods.filter((f) => fields.some((k) => data[f][k].trim()))
  const empty = !data.daily.trim() && !active.length
  const complete = foods.filter((f) => results[f].values)
  const visible = daily.value ? rows : rows.slice(0, 2)
  const normal = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(f: (typeof foods)[number], k: (typeof rows)[number]) {
    const values = results[f].values
    const value = values?.[k]
    if (!value) return "—"
    const tiny = value.lt(0.01)
    const text = (tiny ? small : normal).format(value.toFixed() as `${number}`)
    if (k === "days" && values.packs) {
      // Show which side of the purchase boundary the actual duration falls on.
      const shown = tiny
        ? value.toSignificantDigits(3)
        : value.toDecimalPlaces(2)
      if (shown.times(values.packs.minus(1)).gte(30)) return "< " + text
      if (shown.times(values.packs).lt(30)) return "> " + text
    }
    return text
  }
  const isolate = (s: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  const copy =
    complete.length && complete.length === active.length && !daily.error
      ? [
          m.results,
          ...(daily.value
            ? [
                m.daily +
                  " · " +
                  isolate(data.daily.replace(/\p{Bidi_Control}/gu, "").trim()),
              ]
            : []),
          ...complete.map((f) =>
            [
              m[f],
              ...visible.map((k) => m[k] + " · " + isolate(format(f, k))),
            ].join("\n")
          ),
          ...(daily.value ? [m.note] : []),
        ].join("\n\n")
      : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 wrap-anywhere lg:grid-cols-[1.3fr_1fr]">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.input}</h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              set(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {foods.map((f) => {
            const food = data[f]
            function update(change: Partial<Food>) {
              set({ ...data, [f]: { ...food, ...change } })
            }
            return (
              <fieldset key={f} className="grid min-w-0 content-start gap-3">
                <legend className="mb-3 font-medium">{m[f]}</legend>
                {fields.map((k) => {
                  const error = results[f].errors[k]
                  return (
                    <div key={k} className="grid gap-2">
                      <Label htmlFor={id + f + k}>{m[k]}</Label>
                      <div className="flex min-w-0 gap-2">
                        <Input
                          id={id + f + k}
                          aria-label={m[f] + " · " + m[k]}
                          ref={f === "a" && k === "price" ? first : undefined}
                          dir="ltr"
                          className={control}
                          autoComplete="off"
                          inputMode={
                            k === "size" && food.unit === "items"
                              ? "numeric"
                              : "decimal"
                          }
                          value={food[k]}
                          aria-invalid={!!error}
                          aria-describedby={
                            error ? id + f + k + "err" : undefined
                          }
                          onChange={(e) =>
                            update({ [k]: e.currentTarget.value })
                          }
                        />
                        {k === "size" && (
                          <select
                            className={select}
                            aria-label={m[f] + " · " + m.unit}
                            value={food.unit}
                            onChange={(e) =>
                              update({
                                unit: e.currentTarget.value as Food["unit"],
                              })
                            }
                          >
                            {units.map((u) => (
                              <option value={u} key={u}>
                                {u === "items" ? m.items : u}
                              </option>
                            ))}
                          </select>
                        )}
                        {k === "energy" &&
                          (food.unit === "items" ? (
                            <span className="flex w-[60%] shrink-0 items-center text-sm">
                              {m.each}
                            </span>
                          ) : (
                            <select
                              dir="ltr"
                              className={select}
                              aria-label={m[f] + " · " + m.basis}
                              value={food.basis}
                              onChange={(e) =>
                                update({
                                  basis: e.currentTarget.value as Food["basis"],
                                })
                              }
                            >
                              <option value="kg">kcal/kg</option>
                              <option value="100g">kcal/100 g</option>
                            </select>
                          ))}
                      </div>
                      {error && (
                        <p
                          role="alert"
                          className="text-sm text-destructive"
                          id={id + f + k + "err"}
                        >
                          {m[error]}
                        </p>
                      )}
                    </div>
                  )
                })}
              </fieldset>
            )
          })}
        </div>
        <div className="grid gap-2 border-t pt-4">
          <Label htmlFor={id}>{m.daily}</Label>
          <Input
            id={id}
            value={data.daily}
            dir="ltr"
            className={control}
            inputMode="decimal"
            autoComplete="off"
            aria-invalid={!!daily.error}
            aria-describedby={daily.error ? id + "err" : undefined}
            onChange={(e) => set({ ...data, daily: e.currentTarget.value })}
          />
          {daily.error && (
            <p
              role="alert"
              id={id + "err"}
              className="text-sm text-destructive"
            >
              {m[daily.error]}
            </p>
          )}
        </div>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-3">
          {complete.length ? (
            <>
              <table
                aria-label={m.results}
                className="w-full table-fixed text-sm tabular-nums"
              >
                <thead>
                  <tr>
                    <td className="w-[42%]" />
                    {foods.map((f) => (
                      <th key={f} scope="col" className="pb-3 font-medium">
                        {m[f]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((k) => (
                    <tr
                      key={k}
                      className={
                        k === "per"
                          ? "bg-muted font-semibold"
                          : "border-b last:border-0"
                      }
                    >
                      <th
                        scope="row"
                        className="py-3 ps-2 text-start [font-weight:inherit]"
                      >
                        {m[k]}
                      </th>
                      {foods.map((f) => (
                        <td key={f} className="px-1 text-center">
                          <bdi dir="ltr">{format(f, k)}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {!daily.error && (
                <p className="text-sm text-muted-foreground">
                  {daily.value ? m.note : m.prompt}
                </p>
              )}
            </>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
