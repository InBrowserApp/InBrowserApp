import { flushSync } from "react-dom"
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, RotateCcw, Trash2 } from "@workspace/ui/icons"
import { estimate, example, servings, type Drink } from "./core/caffeine"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const pair = "flex flex-wrap items-center justify-between gap-2"
const button = "min-h-11 h-auto max-w-full whitespace-normal"
const kinds = Object.keys(servings) as (keyof typeof servings)[]

export default function CaffeineCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [drinks, setDrinks] = useState(example)
  const [bed, setBed] = useState("23:00")
  const [half, setHalf] = useState("5")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const result = estimate(drinks, bed, half, lang)
  const { rows, total } = result
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const mg = (value: number) =>
    (value < 0.1 ? "< " + format.format(0.1) : format.format(value)) + " mg"
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const changeLine = (i: number) =>
    mg(rows[i]!.amount) + " → " + mg(rows[i]!.left)
  function replaceDrinks(next: Drink[], index: number) {
    flushSync(() => setDrinks(next))
    document
      .getElementById(id + "drink" + Math.min(index, next.length - 1))
      ?.focus()
  }
  const copy = total
    ? [
        m.bed + " · " + bed,
        m.half + " · " + half,
        m.remaining + " · " + isolate(mg(total.left)),
        m.total + " · " + isolate(mg(total.intake)),
        ...drinks.map(({ kind, time }, i) =>
          [
            m[kind],
            time,
            rows[i]!.previous ? m.yesterday : "",
            isolate(changeLine(i)),
          ]
            .filter(Boolean)
            .join(" · ")
        ),
      ].join("\n")
    : ""
  function field(
    name: string,
    label: string,
    value: string,
    change: (value: string) => void,
    error?: "invalidTime" | "invalidHalf" | "invalidAmount"
  ) {
    const clock = name === "bed" || name.startsWith("time")
    return (
      <label className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5 text-sm font-medium">
        <span className="self-end">{label}</span>
        <Input
          name={name}
          type={clock ? "time" : "text"}
          inputMode={clock ? undefined : "decimal"}
          autoComplete="off"
          dir="ltr"
          className="h-11 min-w-0 px-1.5 tabular-nums md:text-base dark:scheme-dark"
          value={value}
          onChange={(e) => change(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + error : undefined}
        />
      </label>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.15fr_1fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid grid-cols-[minmax(7.5rem,1fr)_1fr] gap-3">
          {field(
            "bed",
            m.bed,
            bed,
            setBed,
            result.invalidBed ? "invalidTime" : undefined
          )}
          {field(
            "half",
            m.half,
            half,
            setHalf,
            result.invalidHalf ? "invalidHalf" : undefined
          )}
        </div>
        {result.invalidHalf && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "invalidHalf"}
          >
            {m.invalidHalf}
          </p>
        )}
        {result.invalidTime && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "invalidTime"}
          >
            {m.invalidTime}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.previous}</p>
        <div className={pair}>
          <h2 className="font-medium">{m.drinks}</h2>
          <Button
            variant="ghost"
            className={button}
            onClick={() => {
              setDrinks(example)
              setBed("23:00")
              setHalf("5")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {drinks.map((drink, i) => {
          const row = rows[i]!
          const update = (patch: Partial<Drink>) =>
            setDrinks(
              drinks.map((item) =>
                item === drink ? { ...item, ...patch } : item
              )
            )
          return (
            <div
              role="group"
              aria-label={m.drink + " " + (i + 1)}
              key={drink.id}
              className="grid min-w-0 grid-cols-[minmax(7.5rem,1fr)_1fr_auto] gap-2 border-t pt-3 sm:grid-cols-[1.7fr_minmax(7.5rem,1fr)_0.85fr_auto]"
            >
              <label className="col-span-3 row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5 text-sm font-medium sm:col-span-1">
                <span className="self-end">
                  {m.drink} {(i + 1).toLocaleString(lang)}
                </span>
                <select
                  id={id + "drink" + i}
                  value={drink.kind}
                  className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
                  onChange={(e) => {
                    const kind = e.target.value as Drink["kind"]
                    update({
                      kind,
                      amount:
                        kind === "custom"
                          ? drink.amount
                          : String(servings[kind][1]),
                    })
                  }}
                >
                  {kinds.map((k) => (
                    <option key={k} value={k}>
                      {m[k]} · {isolate(servings[k][0] + " ml")}
                    </option>
                  ))}
                  <option value="custom">{m.custom}</option>
                </select>
              </label>
              {field(
                "time" + i,
                m.time,
                drink.time,
                (time) => update({ time }),
                row.invalidTime ? "invalidTime" : undefined
              )}
              {field(
                "amount" + i,
                m.amount,
                drink.amount,
                (amount) => update({ amount }),
                row.invalidAmount ? "invalidAmount" : undefined
              )}
              {drinks.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="row-span-2 size-11 self-end"
                  aria-label={m.remove + " " + (i + 1).toLocaleString(lang)}
                  onClick={() =>
                    replaceDrinks(
                      drinks.filter((d) => d !== drink),
                      i
                    )
                  }
                >
                  <Trash2 />
                </Button>
              )}
            </div>
          )
        })}
        <Button
          className={button}
          variant="outline"
          onClick={() =>
            replaceDrinks(
              [
                ...drinks,
                {
                  id: drinks.at(-1)!.id + 1,
                  kind: "custom",
                  time: drinks.at(-1)!.time,
                  amount: "",
                },
              ],
              drinks.length
            )
          }
        >
          <Plus />
          {m.add}
        </Button>
        {result.invalidAmount ? (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "invalidAmount"}
          >
            {m.invalidAmount}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </fieldset>
      {total && (
        <section className={panel}>
          <div className={pair}>
            <h2 className="font-medium">{m.remaining}</h2>
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <div role="status" className="grid gap-4 tabular-nums">
            <strong className="text-3xl font-semibold">
              <bdi dir="ltr">{mg(total.left)}</bdi>
            </strong>
            <div className={pair}>
              <span>{m.total}</span>
              <bdi dir="ltr">{mg(total.intake)}</bdi>
            </div>
            <h3 className="border-t pt-4 text-sm font-medium">{m.byDrink}</h3>
            {drinks.map(({ kind, time, id: key }, i) => (
              <div className={pair} key={key}>
                <span className="text-sm">
                  {m[kind]} · <bdi>{time}</bdi>
                  {rows[i]!.previous ? " · " + m.yesterday : ""}
                </span>
                <bdi dir="ltr">{changeLine(i)}</bdi>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{m.note}</p>
        </section>
      )}
    </div>
  )
}
