import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import { lookup } from "./core/sizes"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function DrillBitSizeConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("#7")
  const result = lookup(text, lang)
  const invalid = !result && !!text.trim()
  const fmt = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 6,
    useGrouping: false,
  }).format
  function format(value: number) {
    // Remove subtraction noise before rounding equal distances to six places.
    const clean = Number(value.toFixed(12))
    return clean < 0.000001
      ? clean.toLocaleString(lang, {
          notation: "scientific",
          maximumSignificantDigits: 3,
        })
      : fmt(clean)
  }
  const metric = result && format(result.mm) + " mm"
  const inches = result && format(result.inch) + " in"
  const rows = result?.rows.map(({ kind, nearby }) => ({
    title: m[kind],
    items: nearby.map(({ name, mm, delta, closest }) => ({
      label:
        kind === "metric"
          ? fmt(mm) + " mm"
          : kind === "fraction"
            ? name + " in"
            : name,
      difference:
        delta === 0
          ? m.exact
          : (delta > 0 ? "+" : "−") + format(Math.abs(delta)),
      closest,
    })),
  }))
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy =
    rows &&
    (() =>
      [
        isolate(metric + " · " + inches),
        ...rows.map(({ title, items }) => {
          const best = items.find((item) => item.closest)!
          return (
            title +
            " · " +
            m.nearest +
            ": " +
            isolate(best.label + " (" + best.difference + ")")
          )
        }),
        m.note,
      ].join("\n"))
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <fieldset className={panel} disabled={!ready}>
          <div className={bar}>
            <label className="font-medium" htmlFor={id}>
              {m.input}
            </label>
            <Button
              className={action}
              size="sm"
              variant="outline"
              disabled={!text}
              onClick={() => {
                setText("")
                document.getElementById(id)?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          <Input
            id={id}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={id + "-hint"}
          />
          <div
            role="group"
            aria-label={m.examples}
            className="flex flex-wrap gap-1.5 sm:gap-2"
          >
            {["5 mm", "13/64", "#7", "F", fmt(0.25) + " in"].map((value) => (
              <Button
                key={value}
                variant="outline"
                size="sm"
                className="min-h-9 px-2 sm:px-2.5"
                dir="ltr"
                onClick={() => setText(value)}
              >
                {value}
              </Button>
            ))}
          </div>
          <p
            role={invalid ? "alert" : undefined}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            id={id + "-hint"}
          >
            {invalid ? m.error : m.hint}
          </p>
        </fieldset>
        <section className={panel}>
          <div className={bar}>
            <h2 className="font-medium">{m.diameter}</h2>
            {copy && (
              <ToolCopyButton
                key={text}
                disabled={!ready}
                className={action}
                value={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            )}
          </div>
          <div
            role="status"
            className="grid min-h-32 place-content-center gap-1 rounded-lg bg-muted/50 p-3 text-center"
          >
            {result ? (
              <>
                <strong
                  className="text-3xl font-semibold tabular-nums"
                  dir="ltr"
                >
                  {metric}
                </strong>
                <span
                  className="text-lg text-muted-foreground tabular-nums"
                  dir="ltr"
                >
                  {inches}
                </span>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                {invalid ? "—" : m.empty}
              </p>
            )}
          </div>
        </section>
      </div>
      {rows && (
        <section className="grid min-w-0 gap-3">
          <h2 className="font-medium">{m.matches}</h2>
          <p className="text-sm text-muted-foreground">{m.note}</p>
          <div className="grid min-w-0 gap-3 lg:grid-cols-2">
            {rows.map(({ title, items }) => (
              <div
                key={title}
                className="grid min-w-0 gap-2 rounded-xl border bg-card p-3 sm:p-4"
              >
                <h3 className="text-sm font-medium">{title}</h3>
                <ul className="grid auto-cols-fr grid-flow-col gap-1.5 text-center tabular-nums">
                  {items.map(({ label, difference, closest }) => (
                    <li
                      key={label}
                      className={
                        "grid content-center gap-1 rounded-lg border px-1 py-2 text-sm sm:text-base " +
                        (closest
                          ? "border-primary/50 bg-muted"
                          : "border-transparent")
                      }
                    >
                      {closest && (
                        <span className="text-xs font-medium">{m.nearest}</span>
                      )}
                      <bdi dir="ltr" className="font-semibold">
                        {label}
                      </bdi>
                      <bdi
                        className="text-xs text-muted-foreground sm:text-sm"
                        dir={difference === m.exact ? "auto" : "ltr"}
                      >
                        {difference}
                      </bdi>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
