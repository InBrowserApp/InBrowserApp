import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { analyze } from "./core/chi-square"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function ChiSquareTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [text, setText] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node) setText(node.value)
  }, [])
  const id = useId()
  const result = analyze(text)
  const empty = result.error === "empty"
  const issue =
    result.error && !empty
      ? result.error === "invalid"
        ? m.invalid.replace("{row}", result.row.toLocaleString(lang))
        : m[result.error]
      : null
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 6 })
  const small = new Intl.NumberFormat(lang, {
    notation: "scientific",
    maximumSignificantDigits: 6,
  })
  const show = (n: number) =>
    n > 0 && n < 1e-6 ? small.format(n) : format.format(n)
  function probability(p: number) {
    if (p < 1e-12) return "< " + show(1e-12)
    // Keep the side of common significance thresholds visible.
    if ([0.1, 0.05, 0.01, 0.001].includes(Number(p.toPrecision(6))))
      return p.toLocaleString(lang, { maximumSignificantDigits: 17 })
    return show(p)
  }
  const stats = result.error
    ? []
    : [
        [m.probability, probability(result.probability)],
        [m.statistic, show(result.statistic)],
        [m.df, show(result.df)],
        [m.effect, show(result.effect)],
        [m.total, result.total.toLocaleString(lang)],
      ]
  const expected = result.expected?.map((row) =>
    row.map((n) =>
      n < 5 && Number(n.toPrecision(6)) === 5 ? "< " + show(5) : show(n)
    )
  )
  const copy = expected
    ? [
        m.method,
        ...stats.map(
          ([label, value]) =>
            label +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        ),
        ...(result.sparse ? [m.sparse] : []),
        "",
        m.expected,
        ...expected.map((row) => row.join("\t")),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            size="sm"
            variant={empty ? "outline" : "ghost"}
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setText(empty ? "30\t20\t10\n10\t20\t30" : "")
              input.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <Textarea
          id={id}
          dir="ltr"
          spellCheck={false}
          wrap="off"
          ref={attach}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!issue}
          aria-describedby={id + "hint" + (issue ? " " + id + "error" : "")}
          className="field-sizing-fixed h-44 resize-y font-mono text-base [tab-size:6]"
        />
        {issue && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {issue}
          </p>
        )}
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <div aria-live="polite">
          {expected ? (
            <dl className="divide-y">
              {stats.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0"
                >
                  <dt className="text-sm">{label}</dt>
                  <dd dir="ltr" className="min-w-0 font-semibold tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {empty ? m.empty : "—"}
            </p>
          )}
          {result.sparse && (
            <p className="mt-2 rounded-lg bg-muted p-3 text-sm">{m.sparse}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.method}</p>
        {expected && (
          <div className="grid min-w-0 gap-2">
            <h3 className="text-sm font-medium">{m.expected}</h3>
            <div
              role="region"
              aria-label={m.expected}
              dir="ltr"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for large tables.
              tabIndex={0}
              className="max-h-64 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
            >
              <table
                aria-label={m.expected}
                className="w-full text-center text-sm tabular-nums"
              >
                <tbody className="divide-y">
                  {expected.map((row, i) => (
                    <tr key={i} className="divide-x">
                      {row.map((n, j) => (
                        <td key={j} className="px-3 py-2 whitespace-nowrap">
                          {n}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
