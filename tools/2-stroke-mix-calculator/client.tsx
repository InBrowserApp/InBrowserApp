import { useState, useEffect, useRef, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, liters, type Unit, type Mix } from "./core/mix"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
export default function MixCalculator({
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
  const first = useRef<HTMLInputElement>(null)
  const empty = !input.amount.trim() && !input.ratio.trim()
  const { result, invalid, selected } = calculate(input, lang)
  const error = invalid.amount || invalid.ratio
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = result
    ? [
        line(m.ratio, result.ratio),
        line(m.gas, result.gas),
        line(m.oil, [result.oil, result.us, result.imperial].join(" · ")),
        line(m.total, result.total),
      ].join("\n")
    : ""
  function field(key: "amount" | "ratio") {
    return (
      <Input
        id={id + key}
        ref={key === "amount" ? first : undefined}
        dir="ltr"
        inputMode="decimal"
        autoComplete="off"
        className="h-11 min-w-0 tabular-nums md:text-base"
        value={input[key]}
        aria-invalid={invalid[key]}
        aria-describedby={
          id + key + "Hint" + (invalid[key] ? " " + id + "error" : "")
        }
        onChange={(e) =>
          set({
            ...input,
            [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
          })
        }
      />
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <Label htmlFor={id}>{m.known}</Label>
          <Button
            variant="ghost"
            className={button}
            onClick={() => {
              set(empty ? example : { ...input, amount: "", ratio: "" })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <select
          id={id}
          className={select}
          value={input.known}
          onChange={(e) =>
            set({ ...input, known: e.target.value as Mix["known"] })
          }
        >
          <option value="gas">{m.gas}</option>
          <option value="total">{m.total}</option>
        </select>
        <div className="grid gap-2">
          <Label htmlFor={id + "amount"}>{m.amount}</Label>
          <div className="flex gap-2">
            {field("amount")}
            <span className="sr-only" id={id + "amountHint"}>
              {m[input.known]} {input.unit}
            </span>
            <select
              dir="ltr"
              className={select + " shrink-0"}
              aria-label={m.unit}
              value={input.unit}
              onChange={(e) => set({ ...input, unit: e.target.value as Unit })}
            >
              {Object.keys(liters).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "ratio"}>{m.ratio}</Label>
          <div dir="ltr" className="flex items-center gap-2">
            {field("ratio")}
            <span
              id={id + "ratioHint"}
              className="shrink-0 pe-2 whitespace-nowrap"
            >
              : 1
            </span>
          </div>
          <div dir="ltr" className="flex flex-wrap gap-2">
            {["25", "32", "40", "50"].map((r) => (
              <Button
                key={r}
                variant={r === selected ? "default" : "outline"}
                aria-pressed={r === selected}
                className="h-11 flex-1 px-2"
                onClick={() => set({ ...input, ratio: r })}
              >
                {r}:1
              </Button>
            ))}
          </div>
        </div>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.manual}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.oil}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <output
          aria-label={m.oil}
          className="text-3xl font-semibold tabular-nums"
        >
          <bdi dir="ltr">{result?.oil ?? "—"}</bdi>
        </output>
        {result ? (
          <>
            <div className="flex flex-wrap gap-x-5 gap-y-2 tabular-nums">
              <bdi dir="ltr">{result.us}</bdi>
              <bdi dir="ltr">{result.imperial}</bdi>
            </div>
            <dl className="grid gap-3 border-t pt-4">
              {(["gas", "total", "ratio"] as const).map((k) => (
                <div key={k} className={bar}>
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          !error && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
