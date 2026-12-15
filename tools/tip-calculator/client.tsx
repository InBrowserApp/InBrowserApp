import { useCallback, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Eraser } from "@workspace/ui/icons"
import { calculate, moneyFormatter, type Input as Values } from "./core/tip"
import type english from "./messages/en.json"
export type Messages = typeof english
const initial = { bill: "", rate: "15", people: "1", tax: "" }

export default function TipCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const form = useRef<HTMLDivElement>(null)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    form.current = node
    if (!node) return
    const fields = Array.from(node.querySelectorAll("input"))
    if (fields.every((el) => el.value === el.defaultValue)) return
    const values = { ...initial }
    for (const el of fields) values[el.name as keyof Values] = el.value
    setInput(values)
  }, [])
  const { errors, result, rate } = calculate(input, lang)
  const money = moneyFormatter(lang)
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  function field(key: keyof Values) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 content-start gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          name={key}
          autoComplete="off"
          inputMode={key === "people" ? "numeric" : "decimal"}
          value={input[key]}
          placeholder={key === "bill" || key === "tax" ? "0" : undefined}
          onChange={(e) => setInput({ ...input, [key]: e.currentTarget.value })}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? id + key + "-error" : undefined}
          className="h-11 tabular-nums md:text-base"
        />
        {error && (
          <p
            role="alert"
            id={id + key + "-error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {field("bill")}
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("rate")}
          {field("people")}
        </div>
        <div className="flex flex-wrap gap-2">
          {[10, 15, 18, 20, 25].map((n) => {
            const active = rate === BigInt(n * 100)
            return (
              <Button
                key={n}
                type="button"
                variant={active ? "default" : "outline"}
                aria-pressed={active}
                className="h-10 flex-1 px-1"
                onClick={() => setInput({ ...input, rate: String(n) })}
              >
                {percent.format(n / 100)}
              </Button>
            )
          })}
        </div>
        {field("tax")}
        <Button
          type="button"
          variant="ghost"
          className="justify-self-start"
          onClick={() => {
            setInput({ ...input, bill: "", tax: "" })
            form.current?.querySelector("input")?.focus()
          }}
        >
          <Eraser />
          {m.clear}
        </Button>
      </div>
      <div
        role="status"
        className="grid min-w-0 content-center gap-4 rounded-xl border bg-muted/40 p-4 tabular-nums sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 md:grid">
          <span className="font-medium">{m.tip}</span>
          <bdi
            dir="ltr"
            className="text-3xl font-semibold tracking-tight md:text-4xl"
          >
            {result ? money(result.tip) : "—"}
          </bdi>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 md:grid">
          <span className="font-medium">{m.total}</span>
          <bdi dir="ltr" className="text-2xl font-semibold md:text-3xl">
            {result ? money(result.total) : "—"}
          </bdi>
        </div>
        {result && result.people > 1n && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 md:grid">
            <span className="font-medium">
              {result.extra ? m.split : m.each}
            </span>
            {result.extra ? (
              <div className="grid justify-items-start gap-1 text-xl font-medium">
                <bdi dir="ltr">
                  {String(result.extra)} × {money(result.each + 1n)}
                </bdi>
                <bdi dir="ltr">
                  {String(result.people - result.extra)} × {money(result.each)}
                </bdi>
              </div>
            ) : (
              <bdi dir="ltr" className="text-2xl font-semibold">
                {money(result.each)}
              </bdi>
            )}
          </div>
        )}
        {result && result.tax > 0n && (
          <div className="flex flex-wrap justify-between gap-2 border-t pt-4 text-sm text-muted-foreground">
            <span>{m.base}</span>
            <bdi dir="ltr">{money(result.base)}</bdi>
          </div>
        )}
      </div>
    </div>
  )
}
