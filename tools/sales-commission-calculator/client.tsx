import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { blank, example, calculate, type Tier } from "./core/commission"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const pair =
  "grid min-w-0 gap-x-2 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
export default function SalesCommissionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const next = useRef(2)
  const add = useRef<HTMLButtonElement>(null)
  const { errors, result } = calculate(input, lang)
  const empty =
    !input.sales.trim() &&
    !input.base.trim() &&
    !input.rate.trim() &&
    !input.tiers.length
  const summary = ["sales", "base", "gross", "effective"] as const
  const method = input.retro ? m.retro : m.marginal
  function isolate(value: string) {
    return lang === "ar" || lang === "he" ? "\u2068" + value + "\u2069" : value
  }
  function line(label: string, value: string) {
    return label + " · " + isolate(value)
  }
  const copy = result
    ? [
        line(m.commission, result.commission),
        ...summary.map((k) => line(m[k], result[k])),
        ...(input.tiers.length ? [m.method + " · " + method] : []),
        m.breakdown,
        ...result.rows.map((r) =>
          isolate(r.sales + " × " + r.rate + " = " + r.commission)
        ),
      ].join("\n")
    : ""
  function field(
    key: string,
    label: string,
    value: string,
    onChange: (v: string) => void
  ) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {label}
        </label>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={value}
          inputMode="decimal"
          dir="ltr"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
          onChange={(e) =>
            onChange(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
        />
        {error && (
          <p
            role="alert"
            id={id + key + "err"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function main(k: "sales" | "base" | "rate", label = m[k]) {
    return field(k, label, input[k], (value) => set({ ...input, [k]: value }))
  }
  function focus(key: string) {
    requestAnimationFrame(() => document.getElementById(id + key)?.focus())
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.settings}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : blank)
              focus("sales")
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className={pair + " grid-cols-2"}>
          {main("sales")}
          {main("base", m.baseInput)}
        </div>
        {main("rate", input.tiers.length ? m.rate + " 1" : m.rate)}
        {input.tiers.map((tier, i) => {
          const n = i + 2
          function edit(patch: Partial<Tier>) {
            set({
              ...input,
              tiers: input.tiers.map((row) =>
                row === tier ? { ...row, ...patch } : row
              ),
            })
          }
          return (
            <div
              key={tier.id}
              className={
                pair +
                " grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] border-t pt-3"
              }
            >
              {field("from" + tier.id, m.from + " " + n, tier.from, (from) =>
                edit({ from })
              )}
              {field("rate" + tier.id, m.rate + " " + n, tier.rate, (rate) =>
                edit({ rate })
              )}
              <Button
                variant="ghost"
                className="col-start-3 row-start-2 size-11"
                aria-label={m.remove + " " + n}
                onClick={() => {
                  set({
                    ...input,
                    tiers: input.tiers.filter((t) => t !== tier),
                  })
                  add.current?.focus()
                }}
              >
                <Trash2 />
              </Button>
            </div>
          )
        })}
        <Button
          ref={add}
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() => {
            const key = next.current++
            set({
              ...input,
              tiers: [...input.tiers, { id: key, from: "", rate: "" }],
            })
            focus("from" + key)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        {input.tiers.length > 0 && (
          <fieldset className="grid min-w-0 border-t pt-2">
            <legend className="pe-2 text-sm font-medium">{m.method}</legend>
            {[false, true].map((retro) => (
              <label
                key={String(retro)}
                className="flex min-h-10 items-center gap-2 text-sm"
              >
                <input
                  type="radio"
                  className="size-4 shrink-0"
                  name={id + "method"}
                  checked={input.retro === retro}
                  onChange={() => set({ ...input, retro })}
                />
                {retro ? m.retro : m.marginal}
              </label>
            ))}
          </fieldset>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.commission}</h2>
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
              aria-label={m.commission}
              className="rounded-lg bg-muted p-4 text-center text-3xl font-semibold tabular-nums"
              dir="ltr"
            >
              {result.commission}
            </output>
            <dl className="grid divide-y">
              {summary.map((k) => (
                <div key={k} className={bar + " py-2"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd dir="ltr" className="font-medium tabular-nums">
                    {result[k]}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-2 rounded-lg border p-3 text-sm">
              <h3 className="font-medium">{m.breakdown}</h3>
              {result.rows.map((r, i) => (
                <div key={i} className={bar + " tabular-nums"}>
                  <bdi dir="ltr">
                    {r.sales} × {r.rate}
                  </bdi>
                  <bdi dir="ltr" className="font-medium">
                    {r.commission}
                  </bdi>
                </div>
              ))}
            </div>
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
