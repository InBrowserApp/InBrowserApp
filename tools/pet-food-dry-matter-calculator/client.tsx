import { useId, useState, useEffect, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { foods, fields, example, calculate, nutrients } from "./core/dry"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const row = "grid grid-cols-[1.2fr_1fr_1fr] items-center gap-2 text-sm"
const blank = { a: {}, b: {} }

export default function PetFoodDryMatterCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [data, set] = useState<typeof example>(blank)
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const empty = foods.every((f) => fields.every((k) => !data[f][k]?.trim()))
  const results = { a: calculate(data.a, lang), b: calculate(data.b, lang) }
  const formatter = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
  })
  function format(n: number | undefined) {
    return n === undefined ? "—" : formatter.format(n / 100)
  }
  const activeFoods = foods.filter((f) => results[f].values.dry !== undefined)
  const visibleNutrients = nutrients.filter((k) =>
    foods.some((f) => results[f].values[k] !== undefined)
  )
  const warnings = foods
    .filter((f) => results[f].warning)
    .map((f) => m[f] + " · " + m.sum)
  const copy =
    activeFoods.length > 0 &&
    foods.every((f) => !Object.keys(results[f].errors).length)
      ? [
          m.results,
          ...activeFoods.map((f) =>
            [
              m[f],
              m.dry + " · " + format(results[f].values.dry),
              ...(visibleNutrients.length ? [m.basis] : []),
              ...visibleNutrients.map(
                (k) => m[k] + " · " + format(results[f].values[k])
              ),
            ].join("\n")
          ),
          ...warnings,
          m.note,
        ].join("\n\n")
      : ""
  const headings = (
    <div className={row + " text-center font-medium"}>
      <span />
      {foods.map((f) => (
        <span key={f}>{m[f]}</span>
      ))}
    </div>
  )
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 wrap-anywhere md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.input}</h2>
          <Button
            variant="outline"
            className={action}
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
        {headings}
        {fields.map((k) => (
          <div key={k} className={row}>
            <span className="font-medium">{m[k]} (%)</span>
            {foods.map((f) => {
              const error = results[f].errors[k]
              return (
                <Input
                  key={f}
                  aria-label={m[f] + " · " + m[k] + " (%)"}
                  ref={f === "a" && k === "moisture" ? first : undefined}
                  autoComplete="off"
                  dir="ltr"
                  className="h-11 min-w-0 px-2 text-center text-base tabular-nums"
                  inputMode="decimal"
                  value={data[f][k] ?? ""}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + f + k : undefined}
                  onChange={(e) =>
                    set({ ...data, [f]: { ...data[f], [k]: e.target.value } })
                  }
                />
              )
            })}
            {foods.map((f) => {
              const error = results[f].errors[k]
              return (
                error && (
                  <p
                    key={f}
                    id={id + f + k}
                    role="alert"
                    className="col-span-3 text-destructive"
                  >
                    {m[f]} · {m[error]}
                  </p>
                )
              )
            })}
          </div>
        ))}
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
          {activeFoods.length > 0 ? (
            <>
              <table
                aria-label={m.results}
                className="w-full table-fixed text-sm tabular-nums"
              >
                <thead>
                  <tr>
                    <td className="w-[36%]" />
                    {foods.map((f) => (
                      <th key={f} scope="col" className="pb-3 font-medium">
                        {m[f]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-muted font-semibold">
                    <th
                      scope="row"
                      className="rounded-s-lg py-4 ps-2 text-start"
                    >
                      {m.dry}
                    </th>
                    {foods.map((f) => (
                      <td key={f} className="text-center last:rounded-e-lg">
                        <bdi>{format(results[f].values.dry)}</bdi>
                      </td>
                    ))}
                  </tr>
                  {visibleNutrients.length > 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className="pt-4 pb-2 text-muted-foreground"
                      >
                        {m.basis}
                      </td>
                    </tr>
                  )}
                  {visibleNutrients.map((k) => (
                    <tr key={k} className="border-b last:border-0">
                      <th scope="row" className="py-3 text-start font-normal">
                        {m[k]}
                      </th>
                      {foods.map((f) => (
                        <td key={f} className="text-center font-medium">
                          <bdi>{format(results[f].values[k])}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {warnings.map((w) => (
                <p key={w} className="text-sm text-destructive">
                  {w}
                </p>
              ))}
            </>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-sm">
              {empty ? m.empty : "—"}
            </p>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
