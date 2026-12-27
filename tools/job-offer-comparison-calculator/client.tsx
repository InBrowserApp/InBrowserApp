import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, example, fields, sides } from "./offers"
import type english from "./messages/en.json"
import type Decimal from "decimal.js"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const columns =
  "grid min-w-0 grid-cols-2 items-center gap-x-3 gap-y-1.5 sm:grid-cols-[1.45fr_1fr_1fr]"
export default function JobOfferComparisonCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(blank)
  const [ready, setReady] = useState(false)
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  useEffect(() => setReady(true), [])
  const empty = sides.every((side) =>
    fields.every((k) => !input[side][k].trim())
  )
  const { errors, result } = calculate(input, lang)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const format = (v: Decimal) => number(v.toNumber())
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const rows = result
    ? (["recurring", "first", "compensation"] as const).map((k) => {
        const diff = result.b[k].minus(result.a[k])
        const higher = diff.isZero()
          ? m.equal
          : m.higher
              .replace("{offer}", diff.gt(0) ? m.b : m.a)
              .replace("{amount}", isolate(format(diff.abs())))
        return {
          label: m[k],
          a: format(result.a[k]),
          b: format(result.b[k]),
          higher,
        }
      })
    : []
  const copy = result
    ? [
        ...rows.map((r) =>
          [
            r.label,
            m.a + " · " + isolate(r.a),
            m.b + " · " + isolate(r.b),
            r.higher,
          ].join("\n")
        ),
        m.match + " · " + isolate(format(result.match)) + "\n" + m.matchHint,
      ].join("\n\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.details}</h2>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              if (!empty) first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className={columns + " border-b pb-2 text-sm font-semibold"}>
          <span className="hidden sm:block" />
          {sides.map((side) => (
            <span key={side} id={id + side}>
              {m[side]}
            </span>
          ))}
        </div>
        {fields.map((k) => (
          <div key={k} className={columns}>
            <span
              id={id + k}
              className="col-span-2 text-sm font-medium sm:col-span-1"
            >
              {m[k]}
            </span>
            {sides.map((side) => {
              const key = side + k
              const invalid = errors.has(key)
              return (
                <Input
                  key={side}
                  ref={key === "abase" ? first : undefined}
                  className="h-11 min-w-0 tabular-nums md:text-base"
                  dir="ltr"
                  inputMode="decimal"
                  autoComplete="off"
                  aria-labelledby={id + side + " " + id + k}
                  aria-invalid={invalid}
                  aria-describedby={id + (invalid ? k + "error" : "hint")}
                  placeholder={k === "base" ? undefined : "0"}
                  required={k === "base"}
                  value={input[side][k]}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [side]: { ...input[side], [k]: e.target.value },
                    })
                  }
                />
              )
            })}
            {sides.some((side) => errors.has(side + k)) && (
              <p
                id={id + k + "error"}
                className="col-span-full text-sm text-destructive"
                role="alert"
              >
                {m.amountError}
              </p>
            )}
          </div>
        ))}
        <Button
          variant="outline"
          disabled={empty}
          className={action + " justify-self-start"}
          onClick={() => setInput({ a: input.b, b: input.a })}
        >
          <ArrowLeftRight />
          {m.swap}
        </Button>
      </fieldset>
      {!errors.size && (
        <section className={panel + " bg-muted/30"}>
          <h2 className="font-semibold">{m.comparison}</h2>
          {!result ? (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          ) : (
            <>
              <div role="status" className="grid min-w-0 gap-4 tabular-nums">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid min-w-0 gap-2 border-b pb-4"
                  >
                    <h3 className="text-sm font-semibold">{row.label}</h3>
                    <dl className="flex min-w-0 flex-wrap gap-3">
                      {sides.map((side) => (
                        <div
                          className="flex flex-1 flex-col justify-between gap-1"
                          key={side}
                        >
                          <dt className="text-sm text-muted-foreground">
                            {m[side]}
                          </dt>
                          <dd className="text-xl font-semibold whitespace-nowrap sm:text-2xl">
                            <bdi dir="ltr">{row[side]}</bdi>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="text-sm">{row.higher}</p>
                  </div>
                ))}
                <div className="grid gap-1">
                  <h3 className="text-sm font-semibold">{m.match}</h3>
                  <p className="text-2xl font-semibold">
                    <bdi dir="ltr">{format(result.match)}</bdi>
                  </p>
                  <p className="text-sm text-muted-foreground">{m.matchHint}</p>
                </div>
              </div>
              <ToolCopyButton
                key={copy}
                value={copy}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className={action + " justify-self-start"}
              />
            </>
          )}
        </section>
      )}
    </div>
  )
}
