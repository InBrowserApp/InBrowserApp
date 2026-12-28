/// <reference lib="es2023.intl" />
import { useEffect, useId, useMemo, useRef, useState } from "react"
import { formatFraction, type Fraction } from "@workspace/fraction-math"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, decimal } from "./distribution"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = "-20\t25%\n10\t1/2\n60\t?"
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function ExpectedValueCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const output = useMemo(() => calculate(input, lang), [input, lang])
  const empty = output.kind === "empty"
  const result = output.kind === "valid" ? output : undefined
  const numbers = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  function format(n: ReturnType<typeof decimal>) {
    if (n.e < -7 || n.e > 23) return n.toSignificantDigits(12).toString()
    // Keep short exact decimals, including the fractional part of large means.
    const rounded =
      n.sd() <= 24 ? n : n.toSignificantDigits(Math.max(12, n.e + 7))
    return numbers.format(rounded.toFixed() as `${number}`)
  }
  const num = (f: Fraction) => format(decimal(f))
  function probability(f: Fraction) {
    const n = decimal(f)
    const exact = formatFraction(f)
    // A rounded decimal may fail the exact total check when pasted back.
    return (n.dp() > 20 || n.e < -7) && exact.length <= 24
      ? exact + " (" + format(n) + ")"
      : format(n)
  }
  function isolate(value: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  }
  const error =
    output.line !== undefined
      ? m[output.kind].replace("{line}", output.line.toLocaleString(lang))
      : output.gap !== undefined
        ? m[output.kind].replace("{gap}", isolate(probability(output.gap)))
        : output.kind === "limit"
          ? m.limit
          : undefined
  const stats = result
    ? ([
        [m.expected, num(result.mean)],
        [m.variance, num(result.variance)],
        [m.sd, format(decimal(result.variance).sqrt())],
        ...(result.missing
          ? [[m.missing, probability(result.missing)] as const]
          : []),
      ] as const)
    : []
  const rows = result?.rows.map(({ x, p, product }) => [
    num(x),
    num(p),
    num(product),
  ])
  const headings = [m.outcome, m.probability, m.product]
  return (
    <div className="grid min-w-0 gap-4 wrap-anywhere">
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className={panel}>
          <div className={bar}>
            <label className="font-semibold" htmlFor={id}>
              {m.input}
            </label>
            <Button
              className={action}
              variant="ghost"
              disabled={!ready}
              onClick={() => {
                setInput(empty ? example : "")
                area.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            id={id}
            ref={area}
            value={input}
            dir="ltr"
            disabled={!ready}
            autoComplete="off"
            spellCheck={false}
            className="field-sizing-fixed min-h-36 resize-y font-mono leading-7 [tab-size:8] tabular-nums md:text-base"
            placeholder={example}
            aria-invalid={!!error}
            aria-describedby={error ? id + "error" : id + "hint"}
            onChange={(e) => setInput(e.target.value)}
          />
          {error && (
            <p
              role="alert"
              id={id + "error"}
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
        </div>
        <section className={panel + " bg-muted/25 tabular-nums"}>
          <div className={bar}>
            <h2 className="font-semibold">{m.expected}</h2>
            {rows && (
              <ToolCopyButton
                className={action}
                key={input}
                disabled={!ready}
                value={() =>
                  [
                    ...stats.map(([k, v]) => k + " — " + isolate(v)),
                    "",
                    headings.join("\t"),
                    ...rows.map((row) => row.join("\t")),
                  ].join("\n")
                }
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            )}
          </div>
          <div role="status" className="grid gap-4">
            <strong className="text-3xl font-semibold sm:text-4xl">
              <bdi dir="ltr">{stats[0]?.[1] ?? "—"}</bdi>
            </strong>
            {empty && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
            {result && (
              <dl className="grid gap-3 border-t pt-4">
                {stats.slice(1).map(([key, v]) => (
                  <div key={key} className={bar}>
                    <dt className="text-muted-foreground">{key}</dt>
                    <dd className="text-lg font-semibold" dir="ltr">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      </div>
      {rows && (
        <div className="min-w-0">
          <h2 className="mb-3 font-semibold" id={id + "table"}>
            {m.breakdown}
          </h2>
          <div
            role="region"
            aria-labelledby={id + "table"}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Enable keyboard scrolling of the results table.
            tabIndex={0}
            className="max-h-80 overflow-auto rounded-xl border focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table
              aria-label={m.breakdown}
              className="w-full text-end text-xs tabular-nums sm:text-sm"
            >
              <thead className="sticky top-0 bg-muted">
                <tr>
                  {headings.map((h, i) => (
                    <th
                      scope="col"
                      key={h}
                      className="p-2 text-end font-medium sm:px-4"
                    >
                      <span className="sr-only sm:not-sr-only">{h} </span>
                      <bdi dir="ltr" className="inline-block">
                        {["x", "P(x)", "x · P(x)"][i]}
                      </bdi>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-t">
                    {row.map((v, j) => (
                      <td
                        className="p-2 whitespace-nowrap last:font-semibold sm:px-4"
                        key={j}
                      >
                        <bdi dir="ltr">{v}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
